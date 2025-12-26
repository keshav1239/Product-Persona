import React, { createContext, useContext, useState } from "react";

export interface FamilyMember {
  id: string;
  name: string;
  condition: string;
  assessment: Record<string, string>;
  relationship?: string;
  insurance?: {
    type: "govt" | "private";
    detail: string;
  };
}

export interface Account {
  id: string;
  primaryEmail: string;
  members: FamilyMember[];
  currentMemberId: string;
}

interface AuthContextType {
  account: Account | null;
  isLoggedIn: boolean;
  login: (account: Account) => void;
  logout: () => void;
  switchMember: (memberId: string) => void;
  addFamilyMember: (member: FamilyMember) => void;
  updateMemberAssessment: (memberId: string, assessment: Record<string, string>, condition: string) => void;
  updateMemberInsurance: (memberId: string, insurance: FamilyMember["insurance"]) => void;
  getCurrentMember: () => FamilyMember | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<Account | null>(() => {
    const saved = localStorage.getItem("account");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (newAccount: Account) => {
    setAccount(newAccount);
    localStorage.setItem("account", JSON.stringify(newAccount));
  };

  const logout = () => {
    setAccount(null);
    localStorage.removeItem("account");
  };

  const switchMember = (memberId: string) => {
    if (account) {
      const updated = { ...account, currentMemberId: memberId };
      login(updated);
    }
  };

  const addFamilyMember = (member: FamilyMember) => {
    if (account) {
      const updated = {
        ...account,
        members: [...account.members, member],
        currentMemberId: member.id
      };
      login(updated);
    }
  };

  const updateMemberAssessment = (memberId: string, assessment: Record<string, string>, condition: string) => {
    if (account) {
      const updated = {
        ...account,
        members: account.members.map(m =>
          m.id === memberId ? { ...m, assessment, condition } : m
        )
      };
      login(updated);
    }
  };

  const updateMemberInsurance = (memberId: string, insurance: FamilyMember["insurance"]) => {
    if (account) {
      const updated = {
        ...account,
        members: account.members.map(m =>
          m.id === memberId ? { ...m, insurance } : m
        )
      };
      login(updated);
    }
  };

  const getCurrentMember = (): FamilyMember | null => {
    if (!account) return null;
    return account.members.find(m => m.id === account.currentMemberId) || null;
  };

  return (
    <AuthContext.Provider
      value={{
        account,
        isLoggedIn: !!account,
        login,
        logout,
        switchMember,
        addFamilyMember,
        updateMemberAssessment,
        updateMemberInsurance,
        getCurrentMember
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

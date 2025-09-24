import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { RoleSelector } from "@/components/RoleSelector";
import { TeacherDashboard } from "@/components/TeacherDashboard";
import { StudentDashboard } from "@/components/StudentDashboard";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

const Index = () => {
  const { user, userRole, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role: 'student' | 'teacher') => {
    navigate('/auth?role=' + role);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (user && userRole === 'teacher') {
    return (
      <div>
        <div className="p-4 flex justify-between items-center bg-background border-b">
          <h1 className="text-xl font-semibold">Welcome, {user.email}</h1>
          <Button onClick={handleSignOut} variant="outline">
            Sign Out
          </Button>
        </div>
        <TeacherDashboard onBack={() => {}} />
      </div>
    );
  }

  if (user && userRole === 'student') {
    return (
      <div>
        <div className="p-4 flex justify-between items-center bg-background border-b">
          <h1 className="text-xl font-semibold">Welcome, {user.email}</h1>
          <Button onClick={handleSignOut} variant="outline">
            Sign Out
          </Button>
        </div>
        <StudentDashboard onBack={() => {}} />
      </div>
    );
  }

  return <RoleSelector onRoleSelect={handleRoleSelect} />;
};

export default Index;

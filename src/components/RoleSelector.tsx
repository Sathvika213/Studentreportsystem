import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RoleSelectorProps {
  onRoleSelect: (role: 'student' | 'teacher') => void;
}

export const RoleSelector = ({ onRoleSelect }: RoleSelectorProps) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center">
        <div className="mb-12">
          <div className="flex justify-center items-center gap-3 mb-6">
            <BookOpen className="h-12 w-12 text-white" />
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              EduTrack Pro
            </h1>
          </div>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Comprehensive Student Information System for modern educational institutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 shadow-edu-elevated">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-3 rounded-full bg-edu-primary/20">
                <Users className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Teacher Portal</CardTitle>
              <CardDescription className="text-white/80">
                Manage grades, attendance, and student progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => navigate('/auth?role=teacher')}
                variant="secondary"
                className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                Teacher Login
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300 shadow-edu-elevated">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-3 rounded-full bg-edu-accent/20">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Student Portal</CardTitle>
              <CardDescription className="text-white/80">
                View grades, attendance, and progress reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => navigate('/auth?role=student')}
                variant="secondary"
                className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                Student Login
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-white/70 text-sm">
          <p>Secure • Reliable • User-Friendly</p>
        </div>
      </div>
    </div>
  );
};
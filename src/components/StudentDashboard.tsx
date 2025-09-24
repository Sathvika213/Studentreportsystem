import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, BookOpen, Calendar, TrendingUp, Award, Clock } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

interface StudentDashboardProps {
  onBack: () => void;
}

const mockGrades = [
  { subject: "Mathematics", grade: "A", percentage: 92, teacher: "Mr. Johnson" },
  { subject: "Science", grade: "B+", percentage: 87, teacher: "Ms. Davis" },
  { subject: "English", grade: "A-", percentage: 89, teacher: "Mrs. Wilson" },
  { subject: "History", grade: "B", percentage: 82, teacher: "Mr. Brown" },
];

const attendanceData = [
  { month: "Jan", attendance: 95 },
  { month: "Feb", attendance: 92 },
  { month: "Mar", attendance: 88 },
  { month: "Apr", attendance: 96 },
  { month: "May", attendance: 94 },
];

const recentActivities = [
  { date: "2024-05-15", activity: "Math Quiz submitted", grade: "A", status: "completed" },
  { date: "2024-05-14", activity: "Science Lab Report", grade: "B+", status: "completed" },
  { date: "2024-05-13", activity: "History Essay", grade: "A-", status: "completed" },
  { date: "2024-05-12", activity: "English Reading Assignment", grade: "Pending", status: "pending" },
];

export const StudentDashboard = ({ onBack }: StudentDashboardProps) => {
  const overallGPA = 3.7;
  const attendanceRate = 93;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="p-2">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Student Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Alex Johnson</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-edu-success/10 text-edu-success">
                <Award className="h-3 w-3 mr-1" />
                Honor Roll
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-edu-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Overall GPA</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-edu-primary">{overallGPA}</div>
              <p className="text-xs text-muted-foreground">4.0 Scale</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-edu-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-edu-success">{attendanceRate}%</div>
              <Progress value={attendanceRate} className="mt-2" />
            </CardContent>
          </Card>
          
          <Card className="shadow-edu-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-edu-warning">3</div>
              <p className="text-xs text-muted-foreground">Due this week</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-edu-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Class</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-bold">Mathematics</div>
              <p className="text-xs text-muted-foreground">10:30 AM</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="grades" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-96">
            <TabsTrigger value="grades" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Grades
            </TabsTrigger>
            <TabsTrigger value="attendance" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Progress
            </TabsTrigger>
          </TabsList>

          <TabsContent value="grades">
            <div className="space-y-6">
              <Card className="shadow-edu-card">
                <CardHeader>
                  <CardTitle>Current Grades</CardTitle>
                  <CardDescription>
                    Your performance across all subjects
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockGrades.map((grade, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{grade.subject}</h3>
                          <p className="text-sm text-muted-foreground">Instructor: {grade.teacher}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-bold text-lg">{grade.percentage}%</div>
                            <Badge variant="outline" className="bg-edu-primary/10 text-edu-primary border-edu-primary/20">
                              {grade.grade}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-edu-card">
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>
                    Latest assignments and submissions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{activity.activity}</p>
                            <p className="text-sm text-muted-foreground">{activity.date}</p>
                          </div>
                        </div>
                        <Badge 
                          variant={activity.status === 'completed' ? 'default' : 'secondary'}
                          className={activity.status === 'completed' ? 'bg-edu-success/10 text-edu-success border-edu-success/20' : ''}
                        >
                          {activity.grade}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="attendance">
            <Card className="shadow-edu-card">
              <CardHeader>
                <CardTitle>Attendance Tracking</CardTitle>
                <CardDescription>
                  Your attendance record over the academic year
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={attendanceData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="attendance" 
                        stroke="hsl(var(--edu-accent))" 
                        strokeWidth={3}
                        dot={{ fill: "hsl(var(--edu-accent))" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-edu-success">186</div>
                    <p className="text-sm text-muted-foreground">Present</p>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-edu-warning">8</div>
                    <p className="text-sm text-muted-foreground">Absent</p>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-edu-info">4</div>
                    <p className="text-sm text-muted-foreground">Late</p>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold">{attendanceRate}%</div>
                    <p className="text-sm text-muted-foreground">Overall</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress">
            <Card className="shadow-edu-card">
              <CardHeader>
                <CardTitle>Academic Progress</CardTitle>
                <CardDescription>
                  Track your improvement across subjects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockGrades.map((grade, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{grade.subject}</span>
                        <span className="text-sm text-muted-foreground">{grade.percentage}%</span>
                      </div>
                      <Progress value={grade.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-edu-primary/5 rounded-lg border border-edu-primary/20">
                  <h4 className="font-medium text-edu-primary mb-2">Performance Summary</h4>
                  <p className="text-sm text-muted-foreground">
                    You're performing excellently across all subjects with an overall GPA of {overallGPA}. 
                    Keep up the great work, especially in Mathematics where you're excelling!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
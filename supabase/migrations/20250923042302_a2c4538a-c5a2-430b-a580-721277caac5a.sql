-- Enable RLS on existing tables and add policies
ALTER TABLE public.student ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher ENABLE ROW LEVEL SECURITY;

-- Add policies for student table (public read access for educational data)
CREATE POLICY "Allow public read access to students" 
ON public.student 
FOR SELECT 
USING (true);

CREATE POLICY "Allow authenticated users to insert students" 
ON public.student 
FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update students" 
ON public.student 
FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated users to delete students" 
ON public.student 
FOR DELETE 
TO authenticated
USING (true);

-- Add policies for teacher table (public read access for educational data)
CREATE POLICY "Allow public read access to teachers" 
ON public.teacher 
FOR SELECT 
USING (true);

CREATE POLICY "Allow authenticated users to insert teachers" 
ON public.teacher 
FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update teachers" 
ON public.teacher 
FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated users to delete teachers" 
ON public.teacher 
FOR DELETE 
TO authenticated
USING (true);
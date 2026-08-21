

import Courses from "@/page/course";
import { Course } from "@/types/course";


const getCourses = async (): Promise<Course[]> => {
  const response = await fetch("http://localhost:5000/courses",{
    next:{tags:["course"],revalidate:6}
  });
  return response.json();
};

export default async function CoursePage(){
    const data = await getCourses()
    console.log(data)
    return (
      <>
      <Courses data={data}/>
      </>
    )
}
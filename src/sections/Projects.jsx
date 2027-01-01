import { ArrowUpRight , Github } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
  {
    title: "Stockflow-inventory-project",
    description: "This is a stock-flow-inventory-projects where one can see , the item they are looking for is in stock or not and if it is in and what is the quantity that is avalible and what category does it belong to. It makes easy for one who is looking for a specific item when they are categorized.",
    image: "/stockflow-image.jpg",
    tags: ["React", "Tailwindcss","TypeScript","NodeJs","HTML","CSS","Javscript" , "Python" , "POSTGRESQL"],
    github: "https://github.com/Suprasannaramaka/stockflow-inventory-project",
    vercel:"https://vercel.com/ramakasuprasannas-projects/stockflow-inventory-project",
    },
     {
    title: "AI_Fitness_Tracker",
    description: "AI-Fitness App project helps users set fitness goals, track calories, log workouts, and even analyze food images using Google Gemini AI to calculate calorie intake automatically",
    image: "/Fitness.jpg",
    tags: ["React", "Tailwindcss","TypeScript","NodeJs","HTML","CSS","Javscript" ,"Next.js" ,"MongoDB" , "Exprees"],
    github: "https://github.com/Suprasannaramaka/Fitness_Tracker",
    vercel:"https://vercel.com/ramakasuprasannas-projects/fitness-tracker"
    },
    
     {
    title: "Quick-Chat",
   description: "A messenger app where every user can share messages , images with their contacts & amny maore.",
    image: "/student-mentor.jpg",
    tags: ["React", "Tailwindcss","TypeScript","NodeJs","HTML","CSS","Javscript" , "MongoDB" , "Express.JS"],
    github: "https://github.com/Suprasannaramaka/CHAT-APP",
    vercel:"https://vercel.com/ramakasuprasannas-projects/chat-app"
    },
     {
    title: "AI_Fitness_Tracker",
    description: "AI-Fitness App project helps users set fitness goals, track calories, log workouts, and even analyze food images using Google Gemini AI to calculate calorie intake automatically",
    image: "/Fitness.jpg",
    tags: ["React", "Tailwindcss","TypeScript","NodeJs","HTML","CSS","Javscript" ,"Next.js" ,"MongoDB" , "Exprees"],
    github: "https://github.com/Suprasannaramaka/Fitness_Tracker",
    vercel:"https://vercel.com/ramakasuprasannas-projects/fitness-tracker"
    },
     {
    title: "Projects Dashboard",
    description: "A personal portfolio website which contains all the projects that has been by myself,thatincludes both personal as well as proffesional work of Mine. ",
    image: "/projectdashboard.jpg",
    tags: ["React", "Tailwindcss","TypeScript","NodeJs","HTML","CSS","Javscript"],
    github: "https://github.com/Suprasannaramaka/Dashboard-Projects",
    },


];
export const Projects = () =>
{
  return (
  <>
  <section id="projects" className="py-32 relative overflow-hidden">
    {/*Bg glows*/}
    <div className="absolute top-1/4 right-0 w-96 bg-primary/5 rounded-full blur-3xl "/>
    <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"/>
  <div className="container mx-auto px-6 relative z-10">
      {/* Section Headers*/}
      <div className="text-center mx-auto max-w-3xl mb-10">
        <h2 className="text-4xl md:text-5xl font-bold  pt-50 mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">projects that 
          <span className="font-serif italic font-normal text-white"> {""} make an impact.</span>
        </h2>
        <p className="text-muted-foreground animate-fade-in animation-delay-200 ">
          A selection of my recent work,from complex web applications to innovate tools that solve 
          real-world problems.
        </p>
      </div>
     {/*Project grid*/}
     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {projects.map((project , idx) =>
      (
        <div key={idx} 
        className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
        style={{animationDelay: `${(idx + 1) * 100}ms`}}>
         {/*Image*/} 
         <div className="relative overflow-hidden aspect-video ">
         <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform-duration-700 group-hover:scale-110"/>
         <div className="absolute inset-0 bg-linear-to-t form-card via-card/50 to-transparent opacity-60"/>
        {/*Overlay Links*/} 
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground  transition-all">
          <ArrowUpRight className="w-5 h-5"/></a>
          <a href={project.github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground  transition-all">
          <Github className="w-5 h-5"/></a>
        </div>
          </div>
            {/*content*/} 
          <div className="p-6 space-y-4">
           <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
            <ArrowUpRight
            className="w-5 h-5 text-muted-foreground group-hover:text-primary
            group-hover:translate-x-1 group-hover:translate-y-1 transition-all"/>
           </div>
           <p className="text-muted-foreground text-sm">{project.description}</p>
           <div className="flex flex-wrap gap-2">
            {project.tags.map((tag , tagIdx) =>
            (
              <span key={tagIdx} 
              className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50  text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300">
            {tag}
            </span>
            ))}
           </div>
          </div>
        </div>
      ))}
     </div>
 {/*view All CTA*/} 
 <div className="text-center mt-12 animate-fade-in animation-delay-500">
  <AnimatedBorderButton>
     View All Projects
     <ArrowUpRight className="w-5 h-5"/>
    </AnimatedBorderButton>
 </div>
    </div>
  </section>
  </>
)}

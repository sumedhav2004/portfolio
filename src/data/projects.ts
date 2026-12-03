const projects = [
    {
        "name" : "InterviewOs",
        "description" : "",
        "deployedLink" : "https://interview-os.sumedhav.me",
        "githubLink" : "https://github.com/sumedhav2004/InterviewOS",
        "imageLink1" : "assets/projects/interviewOS/home.png",
        "imagelink2" : "assets/projects/interviewOS/insider.png",
        "techStack" : ["NextJs", "Postgres", "Redis", "Docker", "Azure", "Message Queues", "WebSockets", "WebRTC"]
    },
    {
        "name" : "Velaro",
        "description" : "",
        "deployedLink" : "https://www.velarotiles.com",
        "githubLink" : "",
        "imageLink1" : "assets/projects/velaro/home.png",
        "imagelink2" : "assets/projects/velaro/insider.png",
        "techStack" : ["NextJs", "tailwindCSS"]
    },
    {
        "name" : "Orbit",
        "description" : "",
        "deployedLink" : "",
        "githubLink" : "https://github.com/sumedhav2004/Pixon",
        "imageLink1" : "assets/projects/interviewOS/home.png",
        "imagelink2" : "assets/projects/interviewOS/insider.png",
        "techStack" : ["NextJs", "Postgres", "Stripe", "Stripe Connect", "Clerk OAuth"]
    },
    {
        "name" : "Portkey Wallet",
        "description" : "",
        "deployedLink" : "https://portkey-ashen.vercel.app",
        "githubLink" : "https://github.com/sumedhav2004/Portkey",
        "imageLink1" : "assets/projects/portkey/home.png",
        "imagelink2" : "assets/projects/portkey/insider.png",
        "techStack" : ["NextJs", "Solana", "tailwindCSS"]
    },
    {
        "name" : "MBM School",
        "description" : "",
        "deployedLink" : "https://www.mbmintercollege.com",
        "githubLink" : "",
        "imageLink1" : "assets/projects/mbm/home.png",
        "imagelink2" : "assets/projects/mbm/insider.png",
        "techStack" : ["NextJs", "tailwindCSS"]
    },
    {
        "name" : "Maison Inde",
        "description" : "",
        "deployedLink" : "https://www.maisoninde.com",
        "githubLink" : "",
        "imageLink1" : "assets/projects/maison-inde/home.png",
        "imagelink2" : "assets/projects/maison-inde/insider.png",
        "techStack" : ["Shopify"]
    },
    {
        "name" : "Paywise",
        "description" : "",
        "deployedLink" : "https://www.paywise.com.au",
        "githubLink" : "",
        "imageLink1" : "assets/projects/paywise/home.png",
        "imagelink2" : "assets/projects/paywise/insider.png",
        "techStack" : ["ReactJs", "NodeJs", "Supabase", "Azure", "Redis-Caching"]
    },
    {
        "name" : "Precision Funding",
        "description" : "",
        "deployedLink" : "https://precisionfunding.com",
        "githubLink" : "https://github.com/sumedhav2004/InterviewOS",
        "imageLink1" : "assets/projects/interviewOS/home.png",
        "imagelink2" : "assets/projects/interviewOS/insider.png",
        "techStack" : ["ReactJs", "NodeJs", "Firebase", "SMTP", "EmailJS"]
    },
    
]

export type Project = (typeof projects)[number];

export default projects;
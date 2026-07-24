export const sampleData = {
  personalInfo: {
    fullName: 'Jane Doe',
    title: 'Senior Software Engineer',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/janedoe',
    github: 'github.com/janedoe',
    website: 'janedoe.dev',
    summary: 'Results-driven Senior Software Engineer with 8+ years of experience designing and building highly scalable web applications. Passionate about performance optimization, clean code, and mentoring junior developers.',
  },
  experience: [
    {
      id: '1',
      company: 'Tech Innovators Inc.',
      role: 'Senior Software Engineer',
      startDate: '2020-01',
      endDate: 'Present',
      location: 'San Francisco, CA',
      bullets: [
        'Spearheaded the migration of a legacy monolithic application to a microservices architecture, reducing deployment time by 40%.',
        'Optimized PostgreSQL queries and implemented Redis caching, improving API response times by 70%.',
        'Mentored a team of 5 junior developers, conducting code reviews and weekly tech talks.',
      ],
    },
    {
      id: '2',
      company: 'DataFlow Systems',
      role: 'Software Engineer',
      startDate: '2017-06',
      endDate: '2019-12',
      location: 'Austin, TX',
      bullets: [
        'Developed and maintained highly responsive React dashboards for real-time data visualization.',
        'Collaborated with cross-functional teams to integrate RESTful APIs into the frontend application.',
        'Implemented automated CI/CD pipelines using GitHub Actions, reducing manual deployment errors.',
      ],
    }
  ],
  education: [
    {
      id: '1',
      institution: 'University of Texas at Austin',
      degree: 'B.S. in Computer Science',
      startDate: '2013-08',
      endDate: '2017-05',
      location: 'Austin, TX',
      gpa: '3.8/4.0',
    }
  ],
  skills: {
    languages: ['JavaScript', 'TypeScript', 'Python', 'Go', 'SQL', 'HTML/CSS'],
    frameworks: ['React', 'Next.js', 'Node.js', 'Express', 'Django', 'Tailwind CSS'],
    tools: ['Git', 'Docker', 'Kubernetes', 'AWS', 'GCP', 'PostgreSQL', 'Redis'],
  },
  projects: [
    {
      id: '1',
      name: 'E-commerce Platform',
      description: 'A full-stack e-commerce platform built with Next.js, Stripe API, and Supabase. Features include user authentication, shopping cart, and secure checkout.',
      link: 'github.com/janedoe/ecommerce-platform',
      techStack: ['Next.js', 'Tailwind CSS', 'Supabase', 'Stripe'],
    },
    {
      id: '2',
      name: 'Real-time Chat App',
      description: 'A scalable real-time chat application using Socket.io and Redis. Supports group chats, typing indicators, and read receipts.',
      link: 'github.com/janedoe/chat-app',
      techStack: ['Node.js', 'Express', 'Socket.io', 'Redis', 'React'],
    }
  ]
};

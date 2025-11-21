import Carts from "./components/Carts";

const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      posts: "Frontend Developer",
      tags: "Full Time",
      tag2: "Junior Level",
      pay: "₹2500 per hour",
      location: "Bangalore, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      posts: "UI/UX Engineer",
      tags: "Full Time",
      tag2: "Senior Level",
      pay: "₹3500 per hour",
      location: "Hyderabad, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "10 days ago",
      posts: "Backend Developer",
      tags: "Part Time",
      tag2: "Junior Level",
      pay: "₹1800 per hour",
      location: "Mumbai, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      posts: "iOS Engineer",
      tags: "Full Time",
      tag2: "Senior Level",
      pay: "₹4200 per hour",
      location: "Bangalore, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "4 days ago",
      posts: "Full Stack Developer",
      tags: "Full Time",
      tag2: "Mid Level",
      pay: "₹3000 per hour",
      location: "Remote, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "6 weeks ago",
      posts: "Cloud Engineer",
      tags: "Full Time",
      tag2: "Senior Level",
      pay: "₹3800 per hour",
      location: "Noida, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      datePosted: "8 days ago",
      posts: "Software Engineer",
      tags: "Full Time",
      tag2: "Mid Level",
      pay: "₹2800 per hour",
      location: "Pune, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/openai.com",
      companyName: "OpenAI",
      datePosted: "10 weeks ago",
      posts: "AI Research Engineer",
      tags: "Full Time",
      tag2: "Senior Level",
      pay: "₹5000 per hour",
      location: "Remote",
    },
    {
      brandLogo: "https://logo.clearbit.com/oracle.com",
      companyName: "Oracle",
      datePosted: "1 week ago",
      posts: "Java Developer",
      tags: "Part Time",
      tag2: "Junior Level",
      pay: "₹1700 per hour",
      location: "Chennai, India",
    },
    {
      brandLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      datePosted: "2 days ago",
      posts: "Product Engineer",
      tags: "Full Time",
      tag2: "Mid Level",
      pay: "₹2600 per hour",
      location: "Bangalore, India",
    },
  ];

  return (
    <>
      <div className="parent">
        {jobOpenings.map((elem, index) => {
          return (
            <div key={index}>
              <Carts
                company={elem.companyName}
                img={elem.brandLogo}
                post={elem.posts}
                date={elem.datePosted}
                price={elem.pay}
                state={elem.location}
                tage1={elem.tags}
                tage2={elem.tag2}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default App;

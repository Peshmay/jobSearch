//Job Search App using JobTech API


type JobHit = {
  id: string;
  headline?: string;
  employer?: { name?: string };
  workplace_address?: { municipality?: string };
  publication_date?: string;
};

type JobSearchResponse = {
  hits: JobHit[];
};

const searchJobs = async (profession: string, city: string): Promise<void> => {
  const url = `https://jobsearch.api.jobtechdev.se/search?q=${profession} ${city}&offset=0&limit=10`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as JobSearchResponse;

    console.log(`\nFound ${data.hits.length} jobs`);
    console.log("-".repeat(50));

    data.hits.forEach((job, index) => {
      const pubDate = job.publication_date
        ? new Date(job.publication_date).toDateString()
        : "Unknown";

      console.log(`${index + 1}. ${job.headline ?? "No Title"}`);
      console.log(`   Company: ${job.employer?.name ?? "Unknown"}`);
      console.log(`   Location: ${job.workplace_address?.municipality ?? "Unknown"}`);
      console.log(`   Publication: ${pubDate}`);
      console.log("-".repeat(50));
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
  }
};

const runApp = async (): Promise<void> => {
  console.log("Welcome to the Job Search App!");
  console.log("Searching for Software Developer jobs in Malmö...");

  await searchJobs("Software Developer", "Malmö");
};

runApp();

import Community from "@/page/commiunity";

async function getMember() {
  const resonse = await fetch("http://localhost:5000/members");
  const result = await resonse.json();
  return result
}

export default async function communityPage() {
  const data = await getMember();

  return (
    <>
      <Community data={data} />
    </>
  );
}

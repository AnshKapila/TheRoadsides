import BookClient from "./BookClient";

export const metadata = {
  title: "Baby Steps to Green Revolution by Seema Chowdhry Dhawan | The Roadsides",
  description: "Explore 'Baby Steps to Green Revolution' by Seema Chowdhry Dhawan. 20 actionable, daily environmental habits for children, families, and schools. Order on Amazon India.",
  openGraph: {
    title: "Baby Steps to Green Revolution | Seema Chowdhry Dhawan",
    description: "20 actionable daily environmental habits for children, families, and schools. Written by Founder of The Roadsides.",
    url: "https://the-roadsides.vercel.app/book",
    images: [{ url: "/book-cover.jpg", width: 800, height: 1200 }],
  }
};

export default function BookPage() {
  return <BookClient />;
}

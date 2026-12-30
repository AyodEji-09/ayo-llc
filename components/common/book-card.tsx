import Image from "next/image";
// import { Button } from "@/components/ui/button";
import { type Book } from "@/data";

export const BookCard = ({
  book,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px",
}: {
  book: Book;
  sizes?: string;
}) => {
  return (
    <div className="w-full">
      <div className="relative h-60 w-full overflow-hidden rounded-sm">
        <Image
          src={book.coverImage}
          alt={book.title}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>

      <div className="space-y-5 pt-3 pb-4">
        <p className="text-sm leading-snug text-[#040815] sm:text-base">
          {book.title}
        </p>
        {/* <Button className="bg-secondary h-auto w-full cursor-pointer rounded-sm px-4 py-2.5 text-sm text-white transition-all duration-300 ease-in-out hover:border hover:border-yellow-500 hover:bg-white hover:text-yellow-500">
          Preview
        </Button> */}
      </div>
    </div>
  );
};

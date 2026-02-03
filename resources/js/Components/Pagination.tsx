import React from "react";
import { Link } from "@inertiajs/react";

type LinkType = {
  url: string | null;
  label: string;
  active: boolean;
};

type MetaType = {
  current_page: number;
  last_page: number;
  from: number;
  to: number;
  total: number;
  links: LinkType[];
};

type PaginationProps = {
  meta: MetaType;
};

export default function Pagination({ meta }: PaginationProps) {
  const { from, to, total, links } = meta;

  return (
    <div className="flex flex-col md:flex-row justify-between items-center text-xs mb-10 mt-10 gap-3">
      {/* Showing X to Y of Z results */}
      <div className="text-gray-600 dark:text-zinc-400">
        Showing {from} to {to} of {total} results
      </div>

      {/* Pagination Links */}
      <div className="flex justify-center space-x-2">
        {links?.map((link, index) =>
          link.url ? (
            <Link
              key={index}
              only={["soloParentList"]}
              href={link.url}
              className={`px-3 py-1 border rounded ${
                link.active ? "bg-blue-600 dark:bg-blue-800 text-white" : ""
              }`}
            >
              <span dangerouslySetInnerHTML={{ __html: link.label }} />
            </Link>
          ) : (
            <span
              key={index}
              className="px-3 py-1 border rounded text-gray-400 dark:text-zinc-400"
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          )
        )}
      </div>
    </div>
  );
}

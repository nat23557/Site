import { useEffect } from "react";

interface SeoHeadProps {
  title: string;
  description: string;
}

export function SeoHead({ title, description }: SeoHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = `${title} | Rama Technologies`;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);

    // Cleanup on unmount
    return () => {
      document.title = "Rama Technologies";
    };
  }, [title, description]);

  return null;
}

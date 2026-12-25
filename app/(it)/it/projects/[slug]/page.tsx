import { caseStudyRoute } from "@/components/case-study";

export const dynamicParams = false;

const route = caseStudyRoute("it");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

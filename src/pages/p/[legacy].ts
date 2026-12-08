import type { APIRoute, GetStaticPaths } from "astro";
import { legacyEntries, redirectPage } from "@/lib/legacy";

export const getStaticPaths = (() =>
  legacyEntries
    .filter(([from]) => from.startsWith("/p/"))
    .map(([from, to]) => ({ params: { legacy: from.slice(3) }, props: { to } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => redirectPage(props.to as string);

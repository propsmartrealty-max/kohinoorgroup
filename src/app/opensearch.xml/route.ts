import { NextResponse } from "next/server";

export const dynamic = "force-static";

const OPENSEARCH_XML = `<?xml version="1.0" encoding="UTF-8"?>
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>Kohinoor Group Pune</ShortName>
  <Description>Search Kohinoor Group residential and commercial projects across Pune &amp; PCMC.</Description>
  <Url type="text/html" method="get" template="https://kohinoor.group/projects?q={searchTerms}" />
  <Url type="application/json" method="post" template="https://kohinoor.group/api/a2a" />
  <InputEncoding>UTF-8</InputEncoding>
</OpenSearchDescription>
`;

export function GET() {
  return new NextResponse(OPENSEARCH_XML, {
    status: 200,
    headers: {
      "Content-Type": "application/opensearchdescription+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

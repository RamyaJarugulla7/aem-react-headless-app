const AEM_ENDPOINT = "http://localhost:4502/content/cq:graphql/TDTraining/endpoint.json";

export const fetchArticles = async ({ tag, startDate, endDate }) => {

  const tagFilter = tag
    ? `{
        name: "tags",
        value: "${tag}",
        _operator: CONTAINS
      }`
    : "";

  const dateFilters = [];

  if (startDate) {
    dateFilters.push(`{
      name: "publishDate",
      value: "${startDate}",
      _operator: GREATER_THAN_EQUAL
    }`);
  }

  if (endDate) {
    dateFilters.push(`{
      name: "publishDate",
      value: "${endDate}",
      _operator: LESS_THAN_EQUAL
    }`);
  }

  const allFilters = [tagFilter, ...dateFilters].filter(Boolean).join(",");

  const query = {
    query: `
    {
      articleModelList(
        filter: {
          _expressions: [${allFilters}]
        }
      ) {
        items {
          title
          abstract {
            plaintext
          }
          publishDate
          tags
          author {
            ... on ProfileModelModel { 
              name
              bio {
                plaintext
              }
              profileImage {
                ... on ImageRef {
                  _path
                }
              }
            }
          }
        }
      }
    }
    `
  };

  const response = await fetch(AEM_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Basic " + btoa("admin:admin")
    },
    body: JSON.stringify(query),
  });

  const result = await response.json();

  if (result.errors) {
    console.error("GraphQL Error 👉", result.errors);
    return [];
  }

  return result.data?.articleModelList?.items || [];
};
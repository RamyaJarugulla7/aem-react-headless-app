const AEM_ENDPOINT = "https://rudolph-hermitlike-hypercritically.ngrok-free.dev/content/cq:graphql/TDTraining/endpoint.json";

export const fetchData  = async () => {
  const query = {
    query: `
    {
      tdcfmList {
        items {
          name
          role {
            plaintext
          }
          id
          dateOfJoining
        }
      }
      newModelList {
        items {
          departmentId
          departmentName
        }
      }
      articleModelList{
        items{
          title
          abstract {
            plaintext
          }
          description {
            plaintext
          }
          publishDate
          tags
          author {
            ... on ProfileModelModel { 
                  name
                  email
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
      "Authorization": "Basic " + btoa("admin:admin"),
      "ngrok-skip-browser-warning": "true"
    },
    body: JSON.stringify(query),
  });

  const result = await response.json();

  if (result.errors) {
    console.error("GraphQL Error 👉", result.errors);
    return { employees: [], departments: [] , articles: [] };
  }

  // return result.data?.tdcfmList?.items || [];
   return {
    employees: result.data?.tdcfmList?.items || [],
    departments: result.data?.newModelList?.items || [],
    articles : result.data?.articleModelList.items || []
  };
};
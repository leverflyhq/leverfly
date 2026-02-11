import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, path = "" }) => {
  const fullTitle = `${title} | LeverFly System Architecture`;
  const defaultDesc = "LeverFly engineers intelligent workflows, automations, and digital systems that help businesses scale efficiently.";
  const baseUrl = "https://leverfly.io";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={`${baseUrl}${path}`} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${baseUrl}${path}`} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={`${baseUrl}${path}`} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description || defaultDesc} />
    </Helmet>
  );
};

export default SEO;

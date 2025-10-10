export default function Home() {
  return null;
}

export async function getServerSideProps({ req, resolvedUrl }) {
  return {
    redirect: {
      destination: `http://app-staging.humaans.io${resolvedUrl}`,
      permanent: false,
    },
  };
}

export default function Home() {
  return null;
}

export async function getServerSideProps({ req, resolvedUrl }) {
  return {
    redirect: {
      destination: `http://localhost:3030${resolvedUrl}`,
      permanent: false,
    },
  };
}

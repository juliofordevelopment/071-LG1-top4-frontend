import Head from 'next/head'
import Layout from '../components/layout';
import CodingAssistant from '../components/coding-assistant';

export default function Home() {
  return (
    <div>
      <Head>
        <title>LangGraph Coding Assistant</title>
        <meta name="description" content="AI Coding Assistant powered by LangGraph" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <CodingAssistant />
      </Layout>
    </div>
  )
}

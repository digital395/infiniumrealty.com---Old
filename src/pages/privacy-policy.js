import React from "react";
import Head from "next/head";
import TopHeader from "@/components/top-header";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PrivacyPolicy from "@/components/privacy-policy";

export default function () {
  return (
    <main className="">
      <Head>
        <title>Privacy Policy - Infinium Realty</title>
        <meta name="description" content="Privacy Policy for Infinium Realty" />
      </Head>
      {/* <TopHeader /> */}
      <Header isSticky={0} />
      <PrivacyPolicy/>
      <Footer />
    </main>
  );
}

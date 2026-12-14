import policy from "./policy.json";

export const metadata = { title: "プライバシーポリシー" };

export default function PrivacyPage() {
  return <article className="ec-container ec-page ec-policy">
    <h1>プライバシーポリシー</h1>
    <p>{policy.introduction}</p>
    {policy.sections.map(({ heading, paragraphs }) => <section key={heading}>
      <h2>{heading}</h2>
      {paragraphs.map(p => <p key={p}>{p}</p>)}
    </section>)}
  </article>;
}

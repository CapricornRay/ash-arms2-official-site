export const metadata = { title: "会社概要" };

export default function CompanyPage() {
  return <section className="ec-company">
    <div className="ec-container">
      <h1>会社概要<small lang="en">COMPANY PROFILE</small></h1>
      <dl>
        <div><dt>社名</dt><dd>株式会社EMBERS</dd></div>
        <div><dt>設立</dt><dd>1997年2月7日</dd></div>
        <div><dt>役員</dt><dd>代表取締役　西久保 和也</dd></div>
        <div><dt>所在地</dt><dd>〒651-1222<br />兵庫県神戸市北区大原一丁目10-1</dd></div>
        <div><dt>事業内容</dt><dd>ゲーム事業</dd></div>
      </dl>
    </div>
  </section>;
}

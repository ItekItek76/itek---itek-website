import { site } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Order({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <section className="bg-green text-white">
      <div className="container-x py-20 md:py-28">
        <h1 className="display text-5xl sm:text-6xl">{t.order.title}</h1>
        <p className="lead mt-6 max-w-xl text-white/85">{t.meta.order}</p>
        <a href={site.orderUrl} target="_blank" rel="noopener" className="btn-yolk mt-8">{t.order.open}</a>
      </div>
    </section>
  );
}

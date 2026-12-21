import Image from "next/image";
import { site } from "@/content/site";
import { dict, type Lang } from "@/content/i18n";

export default function Careers({ lang }: { lang: Lang }) {
  const t = dict[lang].careers;
  return (
    <section className="container-x py-16">
      <div className="max-w-2xl text-lg">
        <h1 className="display text-5xl text-green sm:text-6xl">{t.title}</h1>
        <p className="lead mt-6">{t.body}</p>
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.subject)}`} className="btn-green mt-8">{t.apply}</a>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
          <div>
            <dt className="text-sm font-semibold text-ink/60">{t.email}</dt>
            <dd><a href={`mailto:${site.email}`} className="break-all font-semibold text-green">{site.email}</a></dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink/60">{t.call}</dt>
            <dd><a href={`tel:${site.phoneE164}`} className="font-semibold text-green">{site.phoneDisplay}</a></dd>
          </div>
        </dl>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-5">
        <Image src="/food/careers-group.jpg" alt={t.teamPhoto} width={1521} height={1241} sizes="(max-width: 640px) 100vw, 60vw" className="aspect-[1521/1241] w-full rounded-3xl object-cover sm:col-span-3" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:col-span-2 sm:aspect-auto">
          <Image src="/food/careers-team.jpg" alt={t.photo} fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover" />
        </div>
      </div>

      <h2 className="display mt-20 text-4xl text-green sm:text-5xl">{t.valuesTitle}</h2>
      <p className="lead mt-4 max-w-2xl">{t.valuesIntro}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.values.map((v) => (
          <li key={v.word} className="rounded-3xl bg-green p-6 text-white">
            <p aria-hidden="true" className="display text-6xl text-yolk">{v.word[0]}</p>
            <h3 className="mt-3 text-xl font-bold" lang="en">{v.word}</h3>
            <p className="mt-2 text-white/85">{v.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="display mt-20 text-4xl text-green sm:text-5xl">{t.whyTitle}</h2>
      <ul className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {t.why.map((w) => (
          <li key={w.title}>
            <h3 className="text-xl font-bold">{w.title}</h3>
            <p className="mt-2 leading-relaxed text-ink/75">{w.text}</p>
          </li>
        ))}
      </ul>
      <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.subject)}`} className="btn-green mt-10">{t.apply}</a>
    </section>
  );
}

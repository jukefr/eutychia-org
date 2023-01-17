/** @jsx h */
import { h } from "preact";
import { tw } from "@twind";
import Page from "../components/Page.tsx";

export default function Home() {
  return (
    <Page>
      <div class={tw`leading-loose`}>
        <h2
          class={tw`mt-3 text-2xl font-bold`}
        >
          devenez ingouvernable
        </h2>
        <p>
          nous sommes un collectif autonome queer antifasciste qui héberge des
          bails
        </p>
        <p>nous pensons que la décentralisation de l'internet :</p>
        <ul class={tw`list-disc`}>
          <li>
            <strong>devrait s'agir</strong>{" "}
            de reprendre le pouvoir donné au MANGA<span aria-hidden="true">
              <a class={tw`note`} href="#1">[1]</a>
            </span>, de cultiver des communautés à une échelle organique et
            humaine
          </li>
          <li>
            <strong>ne devraient PAS être</strong>{" "}
            des feuilles de calcul géantes de capital qui se retrouvent
            partout<span aria-hidden="true">
              <a class={tw`note`} href="#2">[2]</a>
            </span>
          </li>
        </ul>
        <p>
          à cette fin, nous publierons du contenu éducatif sur le sujet et
          offrirons des services gratuits
        </p>
        <p>
          les inscriptions seront ouvertes au public dès que
          possible<span aria-hidden="true">
            <a class={tw`note`} href="#3">[3]</a>
          </span>
        </p>
        <p>
          tout est hébergé sur une machine chez un.e
          camarade<span aria-hidden="true">
            <a class={tw`note`} href="#4">[4]</a>
          </span>{" "}
          et routé par un réseau privé virtuel via un fournisseur d'accès
          internet résidentiel vers un serveur prive
          virtuel<span aria-hidden="true">
            <a class={tw`note`} href="#5">[5]</a>
          </span>
        </p>
        <p>
          la machine a été configurée de manière sécurisée et nous nous assurons
          qu'elle reste dans le même état<span aria-hidden="true">
            <a class={tw`note`} href="#6">[6]</a>
          </span>
        </p>
        <p>
          nous ne gardons pas de logs pour quoi que ce soit plus de 5
          minutes<span aria-hidden="true">
            <a class={tw`note`} href="#7">[7]</a>
          </span>
        </p>
        <p>canary devrait être mis à jour toutes les semaines</p>
        <p>
          l'idée serait de rejoindre éventuellement
          chatons.org<span aria-hidden="true">
            <a class={tw`note`} href="#8">[8]</a>
          </span>{" "}
          une fois mis en place et de permettre aux gens de voir où leurs
          données sont hébergées en personne
        </p>
        <p>
          nous voulons sensibiliser les gens au fait que l'internet est
          constitué de simples services que tout le monde peut et devrait opérer
          soi-même
        </p>
        <p>
          reprenez contrôle de vos données <span aria-hidden="true">:3</span>
        </p>
        <hr class={tw`my-3`} />
        <h3 class={tw`text-xl font-bold`}>fichiers</h3>
        <ul class={tw`list-disc`}>
          <li>
            <p>
              <a class={tw`link`} href="/canary.txt">canary disponible ici</a>
            </p>
          </li>
          <li>
            <p>
              <a class={tw`link`} href="/key.txt">
                clé publique disponible ici
              </a>
            </p>
          </li>
        </ul>
        <hr class={tw`my-3`} />
        <h3 class={tw`text-xl font-bold`}>services</h3>
        <ul class={tw`list-disc`}>
          <li>
            <p>
              cachet, un tableau de bord des status des services, est disponible
              sur{" "}
              <a class={tw`link`} href="https://status.eutychia.org">
                status.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              gitlab, une plateforme de partage de code, est disponible sur{" "}
              <a class={tw`link`} href="https://code.eutychia.org">
                code.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              mastodon<span aria-hidden="true">
                <a class={tw`note`} href="#9">[9]</a>
              </span>, une plateforme de partage social, est disponible sur{" "}
              <a class={tw`link`} href="https://social.eutychia.org">
                social.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              element<span aria-hidden="true">
                <a class={tw`note`} href="#9">[9]</a>
              </span>, une plateforme de chat basée sur matrix, est disponible
              sur{" "}
              <a class={tw`link`} href="https://chat.eutychia.org">
                chat.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              pixelfed<span aria-hidden="true">
                <a class={tw`note`} href="#9">[9]</a>
              </span>, une plateforme de partage de photo, est disponible sur
              {" "}
              <a class={tw`link`} href="https://photo.eutychia.org">
                photo.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              peertube<span aria-hidden="true">
                <a class={tw`note`} href="#9">[9]</a>
              </span>, une plateforme de partage de videos, est disponible sur
              {" "}
              <a class={tw`link`} href="https://video.eutychia.org">
                video.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              funkwhale<span aria-hidden="true">
                <a class={tw`note`} href="#9">[9]</a>
              </span>, une plateforme de partage d'audio, est disponible sur
              {" "}
              <a class={tw`link`} href="https://audio.eutychia.org">
                audio.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              plume<span aria-hidden="true">
                <a class={tw`note`} href="#9">[9]</a>
              </span>, une plateforme de partage d'articles, est disponible sur
              {" "}
              <a class={tw`link`} href="https://write.eutychia.org">
                write.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              nextcloud, une plateforme de stockage, est disponible sur{" "}
              <a class={tw`link`} href="https://cloud.eutychia.org">
                cloud.eutychia.org
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              purpur, un serveur minecraft 1.18, est disponible sur{" "}
              <code>gaming.eutychia.org</code>
            </p>
          </li>
          <li>
            <p>
              azerothcore, un serveur world of warcraft 3.3.5, est disponible
              sur <code>gaming.eutychia.org</code>
            </p>
          </li>
        </ul>
        <hr class={tw`my-3`} />
        <h3 class={tw`text-xl font-bold`}>notes</h3>
        <ul class={tw`list-none`}>
          <li>
            <p>
              <span aria-hidden="true" id="1" class={tw`note`}>[1]</span>{" "}
              MANGA se réfère à meta (facebook), apple, netflix, google
              (alphabet), amazon
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="2" class={tw`note`}>[2]</span>{" "}
              la quasi-totalité des blockchains sont des systèmes très
              inefficaces qui n'ont aucune utilité réelle et qui ne devraient
              pas exister en premier lieu
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="3" class={tw`note`}>[3]</span>{" "}
              les inscriptions privées sont ouvertes pour le moment, n'hésitez
              pas à me contacter
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="4" class={tw`note`}>[4]</span>{" "}
              tout est hébergé sur un vieil ordinateur portable qui traînait
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="5" class={tw`note`}>[5]</span>{" "}
              l'ordinateur portable est client d'un hôte wireguard, installé sur
              un serveur virtuel privé bon marché, qui s'occupe de tout le
              routage. tout est actuellement desservi par un fournisseur d'accès
              internet de type résidentiel avec une carte réseau de 100
              megabytes par seconde, mais il est prévu de passer à 10 gigabytes
              par seconde. le serveur virtuel privé est actuellement très
              médiocre et n'a de toute façon qu'un réseau de 100 megabytes par
              seconde
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="6" class={tw`note`}>[6]</span>{" "}
              les disques sont chiffrés, des dispositifs physiques sont utilisés
              pour tout besoin d'authentification, nous essayons de rester au
              courant des événements actuels en matière de sécurité et nous
              appliquons régulièrement les patchs
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="7" class={tw`note`}>[7]</span>{" "}
              idéalement, tous les logs devraient être envoyés directement vers
              /dev/null ou simplement ne pas être émis, mais actuellement la
              configuration a été faite un peu paresseusement et la rétention
              peut atteindre 5 minutes pour certains services (gitlab,
              peertube),{" "}
              <a
                class={tw`link`}
                href="https://code.eutychia.org/eutychia.org/services"
              >
                le code source pour les services et le reverse proxy sont
                disponibles ici
                <svg width="25" height="25" class={tw`inline ml-1`}>
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </g>
                </svg>
              </a>
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="8" class={tw`note`}>[8]</span>{" "}
              chatons.org est une organisation qui vise à sensibiliser aux
              hébergeurs de services éthiques, décentralisés et libres, en
              mettant l'accent sur l'éducation des utilisateurs aux alternatives
              aux produits MANGA qui respectent la vie privée
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="9" class={tw`note`}>[9]</span>{" "}
              la plupart de nos services sont fédérés, ce qui signifie que nos
              instances peuvent interagir avec des instances hébergées n'importe
              où ailleurs par n'importe qui, on appelle l'ensemble de ces
              instances le &quot;fediverse&quot;
            </p>
          </li>
        </ul>
        <hr class={tw`my-3`} />
        <p>
          fait avec <span aria-label="amour" class="gay">❤</span> par k
        </p>
        <p>
          aidez à couvrir les coûts sur{" "}
          <a class={tw`link`} href="https://ko-fi.com/kthnx/">
            ko-fi
            <svg width="25" height="25" class={tw`inline ml-1`}>
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <path d="M15 3h6v6" />
                <path d="M10 14L21 3" />
              </g>
            </svg>
          </a>{" "}
          ou{" "}
          <a class={tw`link`} href="https://liberapay.com/kthnx/">
            liberapay
            <svg width="25" height="25" class={tw`inline ml-1`}>
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <path d="M15 3h6v6" />
                <path d="M10 14L21 3" />
              </g>
            </svg>
          </a>
        </p>
      </div>
    </Page>
  );
}

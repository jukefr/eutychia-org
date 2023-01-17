/** @jsx h */
import { h } from "preact";
import { tw } from "@twind";

import Page from "../components/Page.tsx";

export default function Home() {
  return (
    <Page isHome={true}>
      <div class={tw`leading-loose`}>
        <h2 class={tw`mt-3 text-2xl font-bold`}>become ungovernable</h2>
        <p>
          we are a queer antifascist autonomous collective that hosts stuff
        </p>
        <p>we believe that decentralization of the internet :</p>
        <ul class={tw`list-disc`}>
          <li>
            <strong>should be</strong>{" "}
            taking back the power given to the MANGA<span aria-hidden="true">
              <a class={tw`note`} href="#1">[1]</a>
            </span>, nurturing communities on an organic and human scale
          </li>
          <li>
            <strong>should NOT be</strong>{" "}
            giant capital spreadsheets that get mirrored all over the
            place<span aria-hidden="true">
              <a class={tw`note`} href="#2">[2]</a>
            </span>
          </li>
        </ul>
        <p>
          to this end we will be releasing educational content on the matter as
          well as offering free of charge services
        </p>
        <p>
          registrations will be opened to the public as soon as
          possible<span aria-hidden="true">
            <a class={tw`note`} href="#3">[3]</a>
          </span>
        </p>
        <p>
          everything is hosted on a machine at a comrade's
          place<span aria-hidden="true">
            <a class={tw`note`} href="#4">[4]</a>
          </span>{" "}
          and routed by a virtual private network through a residential internet
          service provider to a virtual private server on some random cloud
          host<span aria-hidden="true">
            <a class={tw`note`} href="#5">[5]</a>
          </span>
        </p>
        <p>
          the machine was setup securely and we ensure it remains in the same
          state<span aria-hidden="true">
            <a class={tw`note`} href="#6">[6]</a>
          </span>
        </p>
        <p>
          we don't keep logs for anything more than 5
          minutes<span aria-hidden="true">
            <a class={tw`note`} href="#7">[7]</a>
          </span>
        </p>
        <p>canary should be updated weekly</p>
        <p>
          the idea would be to eventually join
          chatons.org<span aria-hidden="true">
            <a class={tw`note`} href="#8">[8]</a>
          </span>{" "}
          once setup and allow people to see where their data is hosted in
          person
        </p>
        <p>
          we aim to raise awareness to the fact that the internet is merely
          services that anyone can and should run themselves
        </p>
        <p>
          reclaim your datas <span aria-hidden="true">:3</span>
        </p>
        <hr class={tw`my-3`} />
        <h3 class={tw`text-xl font-bold`}>files</h3>
        <ul class={tw`list-disc`}>
          <li>
            <p>
              <a class={tw`link`} href="/canary.txt">
                canary is available here
              </a>
            </p>
          </li>
          <li>
            <p>
              <a class={tw`link`} href="/key.txt">
                public key is available here
              </a>
            </p>
          </li>
        </ul>
        <hr class={tw`my-3`} />
        <h3 class={tw`text-xl font-bold`}>services</h3>
        <ul class={tw`list-disc`}>
          <li>
            <p>
              cachet, a service status dashboard, is available at{" "}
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
              gitlab, a code sharing platform, is available at{" "}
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
              </span>, a social sharing platform, is available at{" "}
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
              </span>, a chat platform using matrix, is available at{" "}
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
              </span>, a photo sharing platform, is available at{" "}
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
              </span>, a video sharing platform, is available at{" "}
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
              </span>, an audio sharing platform, is available at{" "}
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
              </span>, an article sharing platform, is available at{" "}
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
              nextcloud, a file sharing platform, is available at{" "}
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
              purpur, a 1.18 minecraft server, is available at{" "}
              <code>gaming.eutychia.org</code>
            </p>
          </li>
          <li>
            <p>
              azerothcore, a 3.3.5 world of warcraft server, is available at
              {" "}
              <code>gaming.eutychia.org</code>
            </p>
          </li>
        </ul>
        <hr class={tw`my-3`} />
        <h3 class={tw`text-xl font-bold`}>notes</h3>
        <ul class={tw`list-none`}>
          <li>
            <p>
              <span aria-hidden="true" id="1" class={tw`note`}>[1]</span>{" "}
              MANGA refers to meta (facebook), apple, netflix, google
              (alphabet), amazon
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="2" class={tw`note`}>[2]</span>{" "}
              most all of blockchains are very wasteful systems that have no
              real use and should not exist in the first place systems
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="3" class={tw`note`}>[3]</span>{" "}
              private registrations are open for now, feel free to contact me
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="4" class={tw`note`}>[4]</span>{" "}
              everything is hosted on an old laptop that was laying around
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="5" class={tw`note`}>[5]</span>{" "}
              the laptop is a client of a wireguard host, setup on a cheap
              virtual private server, it does all the proxying. everything is
              currently served via a residential grade internet service provider
              with a 100 megabytes per second network card but plans are to
              upgrade to 10 gigabytes per second. the virtual private server
              used is currently very trash and only has a 100 megabytes per
              second network anyways
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="6" class={tw`note`}>[6]</span>{" "}
              drives are encrypted, physical devices are used for any
              authentication needs, we try to stay aware of current security
              events and pull patches regularly
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="7" class={tw`note`}>[7]</span>{" "}
              ideally every log would be piped directly to /dev/null or simply
              not output, but currently the setup was done a bit lazily and
              retention can be up to 5 minutes for some services (gitlab,
              peertube),{" "}
              <a
                class={tw`link`}
                href="https://code.eutychia.org/eutychia.org/services"
              >
                the source for the services and the reverse proxy are available
                here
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
              chatons.org is an organisation that aims to bring awareness to
              hosts of ethical, decentralized and libre services with a focus on
              educating users on privacy aware alternatives to MANGA products
            </p>
          </li>
          <li>
            <p>
              <span aria-hidden="true" id="9" class={tw`note`}>[9]</span>{" "}
              most of our services are federated services, meaning our instances
              can interact with instances hosted anywhere else by anyone else,
              people call the ensemble of these instances the
              &quot;fediverse&quot;
            </p>
          </li>
        </ul>
        <hr class={tw`my-3`} />
        <p>
          made with <span aria-label="love" class="gay">❤</span> by k
        </p>
        <p>
          help cover the costs on{" "}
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
          or{" "}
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

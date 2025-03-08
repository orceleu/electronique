import Image from "next/image";
import dynamic from "next/dynamic";
import electrorep from "../public/electrolabimglab.jpg";
import Footer from "./clientComponent/footer";
export default function Home() {
  const NavBar = dynamic(() => import("./clientComponent/navBar"), {
    loading: () => <p>Loading...</p>,
  });
  const Select = dynamic(() => import("./clientComponent/selectTab"), {
    loading: () => <p>Loading...</p>,
  });
  const GetFullaccess = dynamic(
    () => import("././clientComponent/getFullaccess"),
    {
      loading: () => <p>Loading...</p>,
    }
  );
  const userComment = [
    {
      names: "James",
      metier: "Electrical engineer",
      text: "it's like an interactive book",
    },
    {
      names: "Corpes",
      metier: "Electronician",
      text: "a must have! thanks.",
    },
    {
      names: "Carls",
      metier: "Electronic engineer",
      text: "great platform,it help me a lot in my study",
    },
    {
      names: "Luzia",
      metier: "Youtuber",
      text: "exactly what i needed to find project.",
    },
  ];
  return (
    <div>
      <NavBar />
      <main>
        <br />
        <br />
        <br />
        <br />{" "}
        <div className=" w-full ">
          <Image
            src={electrorep}
            alt="Background"
            className="  brightness-50" // Met l'image en arrière-plan
          />
        </div>
        <div className=" p-5 font-thin">Created by Ing Euler.</div>
        <p className="text-4xl font-bold text-center  mt-[30px] md:mt-[50px] p-4">
          A better way to learn electronics.
        </p>
        <p className=" my-1 text-center p-4  ">
          (Get access to a thousant of well oganized ressources, schematics,{" "}
          <span className="text-emerald-600">AI expert assistant</span> trained
          on all schematics(the first One), and calculation)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-5 md:mx-[100px]">
          <div className="grid gap-2 my-4 shadow-lg rounded-md w-full bg-slate-50 border p-4">
            <p className="text-center p-4 font-bold">
              Votre assistant électronique pour tous vos projets. Simplifiez
              votre travail avec :
            </p>{" "}
            <p className="text-gray-700">
              <span className="font-bold">-Calculs et conversions :</span> Des
              outils essentiels pour vos besoins quotidiens.
            </p>
            <p className="text-gray-700 ">
              <span className="font-bold">-Bibliothèque de schémas : </span> Une
              collection de schémas (projets) populaires et professionnels à
              portée de main, conçue pour les{" "}
              <span className="font-semibold text-emerald-600">amateurs</span>,{" "}
              <span className="font-semibold text-emerald-600">étudiants</span>{" "}
              et les{" "}
              <span className="font-semibold text-emerald-600">
                professionnels
              </span>{" "}
              .
            </p>
            <p className="text-gray-700 ">
              <span className="font-bold">-AI assistant: </span> nous savont que
              l&apos;electronique st une science dure , c&apos;est la
              qu'intervient l&apos;assistant AI ,specialement pour
              l&apos;apprehension des schemas.
            </p>
            <p className="text-gray-700 ">
              <span className="font-bold">
                -Base de données de composants :{" "}
              </span>{" "}
              Les composants de base et circuits intégrés populaires pour vos
              projets.
            </p>
            <p className="text-gray-700 ">
              <span className="font-bold">
                -Téléchargement de schémas PDF :
              </span>{" "}
              Accédez à vos ressources hors ligne.
            </p>
          </div>
          <div className="">
            <p className="text-gray-700 text-center font-bold my-5 text-xl">
              WHATS PRO USER SAY.
            </p>
            <div className="grid grid-cols-2 gap-1">
              {userComment.map((data, i) => (
                <div key={i} className="border">
                  <div key={i + 1} className="p-5 grid gap-2">
                    <p key={i + 2} className="font-bold">
                      {data.names}.
                      <span key={i + 3} className="text-gray-500">
                        ({data.metier})
                      </span>
                    </p>
                    <p key={i + 3} className="text-center text-gray-700 p-5">
                      {data.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Select />
        <Footer />
      </main>

      <GetFullaccess />
    </div>
  );
}

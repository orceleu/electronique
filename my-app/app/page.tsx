import Image from "next/image";
import dynamic from "next/dynamic";
import electrorep from "../public/electrolabimglab.jpg";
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
  return (
    <div>
      <NavBar />
      <main>
        <br />
        <br />
        <br />
        <br />
        <Image
          className="dark:invert w-full"
          src={electrorep}
          alt="electro representation"
          priority
        />
        <p className="text-4xl font-bold text-center mt-[50px] md:mt-[100px] p-4">
          A better way to learn electronics.
        </p>
        <p className="text-gray-700 my-5 text-center p-4">
          (Get access to a thousant of well oganized ressources, schematics, and
          calculation)
        </p>
        <p className="my-3 text-center  text-gray-700">Created by Ing Euler.</p>{" "}
        <p className="text-center p-4 text-gray-700">
          Votre assistant électronique pour tous vos projets. Simplifiez votre
          travail avec :
        </p>{" "}
        <div className="flex justify-center p-4 ">
          <div className="grid gap-2 my-4 shadow-sm rounded-md bg-slate-50 border p-4">
            <p className="text-gray-700 ">
              <span className="font-bold">-Calculs et conversions :</span> Des
              outils essentiels pour vos besoins quotidiens.
            </p>
            <p className="text-gray-700 ">
              <span className="font-bold">-Bibliothèque de schémas : </span> Une
              collection de schémas (projets) populaires et/ou professionnels à
              portée de main, conçue pour les{" "}
              <span className="font-semibold text-emerald-600">amateurs</span>,{" "}
              <span className="font-semibold text-emerald-600">étudiants</span>{" "}
              les et les{" "}
              <span className="font-semibold text-emerald-600">
                professionnels
              </span>{" "}
              .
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
        </div>
        <Select />
      </main>
      <div className="flex my-auto justify-end end-3 bg-gray-100 w-full h-[100px] fixed bottom-0">
        <GetFullaccess />
      </div>
    </div>
  );
}

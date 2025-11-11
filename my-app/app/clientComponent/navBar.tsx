"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUp,
  Book,
  Calculator,
  CalculatorIcon,
  CircuitBoardIcon,
  Component,
  Eye,
  EyeOff,
  HomeIcon,
  LoaderIcon,
  LogOutIcon,
  MenuIcon,
  MessageCircleCodeIcon,
} from "lucide-react";

import {
  appName,
  instagramPageLink,
  priceId1,
  priceId2,
  priceId3,
  priceId4,
  priceId5,
  priceId6,
  welcomeEmail,
} from "../constKey/constKey";
import Image from "next/image";
import logo from "@/public/logo/circuit_skills_logo.jpg";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import mastercard from "@/public/logo/mastercard.png";
import securePayment from "@/public/logo/securepayment.png";

import { useAuth } from "../auth/context/AuthContext";
import { MdAccountCircle, MdUpdate } from "react-icons/md";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, db } from "../auth/firebase/config";
import axios from "axios";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Feature } from "./getFullaccess";
import { RiRobot2Line, RiVisaFill } from "react-icons/ri";
import { FaStripe } from "react-icons/fa6";
import { sendEmail } from "../auth/function/sendEmail";
import { useToast } from "@/components/hooks/use-toast";
const options = [
  { price: 5, credits: 2000, stripe_priceId: priceId1 },
  {
    price: 10,
    credits: 4000,
    stripe_priceId: priceId2,
  },
  {
    price: 20,
    credits: 8000,
    stripe_priceId: priceId3,
  },
  {
    price: 30,
    credits: 15000,
    stripe_priceId: priceId4,
  },
  {
    price: 40,
    credits: 20000,
    stripe_priceId: priceId5,
  },
  {
    price: 50,
    credits: 25000,
    stripe_priceId: priceId6,
  },
];

export default function NavBar() {
  const { isPro, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const price = useRef<number>(0);
  const credit = useRef<number>(0);
  //   const [user, setUser] = useState<User | null>(null);

  const price_id_stripe_selected = useRef("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const userId = useRef<string | null>("");
  const userEmail = useRef<string | null>("");
  const [isUserPro, setUserPro] = useState("pro");
  const [credits, setCredits] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [schematicsDataPro, setSchematicsDataPro] = useState<Document[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRePassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const { toast } = useToast();
  const handleSignUp = async (e: any) => {
    e.preventDefault();
    console.log({ email, password });

    /* if (password == repassword) {
      setIsLoginLoading(true);
      try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        console.log({ res });
        setEmail("");
        setPassword("");
        // createCustomerId(email);
        sessionStorage.setItem("firstSignUp", "yes");
        router.replace("/auth/user");
      } catch (error) {
        console.log("your password length must be up 6 ");
        console.error(error);
        setIsLoginLoading(false);
        toast({
          variant: "destructive",
          title: `${error}`,
        });
      }
    } else {
      console.log("password must be identique!");
      toast({
        variant: "destructive",
        title: "password must be identique!",
      });
    }
*/

    setIsLoginLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      console.log({ res });
      setEmail("");
      setPassword("");
      // createCustomerId(email);
      // sessionStorage.setItem("firstSignUp", "yes");
      sendEmail(email, welcomeEmail);
      router.push("/calculators");
    } catch (error) {
      console.log("your password length must be up 6 ");
      console.error(error);
      setIsLoginLoading(false);
      toast({
        variant: "destructive",
        title: `${error}`,
      });
    }
  };
  const HandleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoginLoading(true);
    try {
      const userCresidential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log(userCresidential.user);

      router.push("/calculators");
    } catch (error) {
      console.log(error);
      setIsLoginLoading(false);
      toast({
        variant: "destructive",
        title: `${error}`,
      });
    }
  };

  const handleClick = (index: number) => {
    const { price: p, credits: c, stripe_priceId: d } = options[index];
    price.current = p;
    credit.current = c;
    if (d) {
      price_id_stripe_selected.current = d;
    } else {
      console.log("price ID undefined");
    }

    setSelectedIndex(index);
    console.log(credit.current);
  };

  async function selectPlan(
    price_id: string,

    stripeCustomerEmail: string | null,
    userId: string | null,
    credit: number,
    isUpdate: boolean
  ) {
    console.log(price_id);

    await axios
      .post("/api/checkout", {
        price_Id: price_id,
        user_Id: userId,
        customer_Email: stripeCustomerEmail,
        credits: credit,
        isUpdate: isUpdate,
      })
      .then((res) => {
        console.log(res.data);

        router.push(`${res.data.session}`);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  const listSchematicsPro = async (isPro: boolean) => {
    if (isPro) {
      const querySnapshot = await getDocs(collection(db, "schema"));
      const docs: Document[] = querySnapshot.docs.map(
        (doc) => doc.data() as Document
      );
      setSchematicsDataPro(docs);
      console.log(docs);
      console.log(schematicsDataPro);
    } else {
      //no need to list pro data
    }
  };

  const getCustomerdata = async (email: string) => {
    const docRef = doc(db, "users", email); // replace with customerID
    const docSnap = await getDoc(docRef);
    if (docSnap) {
      setLoading(false);
    }
    if (docSnap.exists()) {
      if (docSnap.data().ispro) {
        listSchematicsPro(docSnap.data().ispro);
        setUserPro("pro");
        setCredits(docSnap.data().credits);

        console.log(`user is Pro?:${docSnap.data().ispro}`);
        console.log(`user is Pro?:${isUserPro}`);
      } else {
        setUserPro("free");

        console.log(`user is Pro?:${isUserPro}`);
      }
    } else {
      setUserPro("free");

      console.log(`user is Pro?:${isUserPro}`);
    }
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      //setUser(currentUser);

      if (user !== null && user !== undefined) {
        if (user.email !== null) {
          getCustomerdata(user.email);
        }

        userId.current = user.uid;
        userEmail.current = user.email;

        //checkFirstSignUp();
      } /*else {
        router.replace("/auth"); bug aller retour entre auth et user/auth
      }*/
    });
    return () => unsubscribe();
  }, [user]);

  const links = [
    {
      href: "/",
      label: "Home",
      title: "Go to homepage",
      icon: <HomeIcon />,
    },
    {
      href: "/calculators",
      label: "Calculators",
      title: "See calculators section",
      icon: <Calculator className="text-emerald-600" />,
    },
    {
      href: "/schematics",
      label: "Schematics",
      title: "Go to schematics section",
      icon: <CircuitBoardIcon className="text-emerald-600" />,
    },
    {
      href: "/components",
      label: "Components",
      title: "Go to component section",
      icon: <Component className="text-emerald-600" />,
    },
  ];
  const logOut = async () => {
    await signOut(auth);
    if (user == null) {
      router.refresh();
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <nav
        className="flex justify-between items-center p-3 max-w-7xl mx-auto"
        aria-label="Main navigation"
      >
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3" title="Circuitskill">
          <Image
            src={logo}
            alt="Circuitskills logo "
            title="circuitskills logo"
            className="size-[30px] md:size-[40px] rounded-full"
            priority
          />
          <p className="text-xl font-semibold">{appName}</p>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-3">
          {links.map(({ href, label, title, icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  title={title}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                    isActive
                      ? "bg-slate-100 font-semibold"
                      : "hover:bg-slate-100"
                  }`}
                >
                  {icon} {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          {isPro && (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <ArrowUp />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle className="text-center">Add credits </DialogTitle>
                <div>
                  {" "}
                  <div className="grid grid-cols-3 gap-4">
                    {options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleClick(index)}
                        className={`py-2 px-2 rounded-lg shadow-md transition-colors text-sm text-center
              ${
                selectedIndex === index
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-500 text-white hover:bg-gray-600"
              }`}
                      >
                        {option.credits} credits
                      </button>
                    ))}
                  </div>
                  <Button
                    className="w-full mt-5"
                    variant="outline"
                    onClick={() => {
                      selectPlan(
                        price_id_stripe_selected.current,
                        userEmail.current,
                        userId.current,
                        credit.current + Number(credits),
                        true
                      );
                    }}
                  >
                    <span className="text-emerald-600 font-semibold">Add:</span>
                    {selectedIndex !== null && (
                      <p className="text-center text-lg font-semibold">
                        <span className="text-emerald-600 mx-1">
                          {credit.current}
                        </span>
                        <span className="text-emerald-600">
                          credits - {price.current}$
                        </span>
                      </p>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {isPro && (
            <p>
              AI credit:{" "}
              <span className="text-gray-700 font-bold">{credits}</span>
            </p>
          )}
        </div>
        {/* Desktop Buttons */}
        <div className="hidden lg:flex justify-center gap-3">
          {user ? (
            <p>
              <span>
                <MdAccountCircle />
              </span>
              {user?.email}
            </p>
          ) : (
            <div className="flex items-center gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-500 ">
                    Login
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle className="text-center">get access </DialogTitle>
                  <div>
                    <div className="w-full   bg-white ">
                      <Tabs defaultValue="createAccount" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="login">Login</TabsTrigger>
                          <TabsTrigger value="createAccount">
                            Register
                          </TabsTrigger>
                        </TabsList>
                        <TabsContent value="login" className="p-6 space-y-4">
                          <h2 className="text-2xl font-bold text-center">
                            Welcome back!
                          </h2>

                          <form className=" space-y-2" onSubmit={HandleSubmit}>
                            <div className="p-2">
                              <label className="block text-sm font-medium mb-1">
                                Email
                              </label>
                              <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full"
                                required
                              />
                            </div>
                            <div className="p-2">
                              <label className="block text-sm font-medium mb-1">
                                Password
                              </label>
                              <div className="relative w-full">
                                <Input
                                  type={showPassword ? "text" : "password"}
                                  placeholder="Enter your password"
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  className="w-full"
                                  required
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                                  onClick={() =>
                                    setShowPassword((prev) => !prev)
                                  }
                                >
                                  {showPassword ? (
                                    <Eye className="h-4 w-4" />
                                  ) : (
                                    <EyeOff className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>

                              <p className="text-gray-600 text-sm my-3 font-semibold">
                                Forgot your password?{" "}
                                <a
                                  href={instagramPageLink}
                                  className="text-emerald-600 underline"
                                >
                                  contact us.
                                </a>
                              </p>
                            </div>

                            <Button
                              type="submit"
                              className="w-full mt-4 bg-gray-600 hover:bg-gray-500"
                            >
                              {isLoginLoading ? (
                                <>
                                  <LoaderIcon className="animate-spin" />
                                </>
                              ) : (
                                <p>Login</p>
                              )}
                            </Button>
                          </form>
                        </TabsContent>
                        <TabsContent
                          value="createAccount"
                          className="p-6 space-y-4"
                        >
                          <ScrollArea className="h-[500px]">
                            <h2 className="text-xl font-bold text-center text-gray-800">
                              Sign up in seconds and get instant access to:
                            </h2>

                            {/* Features */}
                            <div className="flex justify-center">
                              <div className="bg-white shadow-md rounded-md p-3 w-full max-w-md space-y-2">
                                <div className="grid grid-cols-2 gap-1 md:gap-3">
                                  <Feature
                                    icon={
                                      <CircuitBoardIcon className="text-emerald-600" />
                                    }
                                    text="100+ Ready-to-use Schematics"
                                  />
                                  <Feature
                                    icon={
                                      <MessageCircleCodeIcon className="text-emerald-600" />
                                    }
                                    text="AI Tutor Assistance"
                                  />
                                  <Feature
                                    icon={
                                      <RiRobot2Line className="text-emerald-600" />
                                    }
                                    text="2000 AI Credits"
                                  />
                                  <Feature
                                    icon={<Book className="text-emerald-600" />}
                                    text="7 Exclusive eBooks"
                                  />
                                  <Feature
                                    icon={
                                      <CalculatorIcon className="text-emerald-600" />
                                    }
                                    text="Advanced Calculations & Formulas"
                                  />
                                  <Feature
                                    icon={
                                      <MdUpdate className="text-emerald-600" />
                                    }
                                    text="Regular Updates with New Circuits"
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Payment Options */}
                            <div className="flex justify-center my-3 gap-4 items-center">
                              <Image
                                src={securePayment}
                                alt="secure payment"
                                className="w-[50px] h-[30px]"
                              />
                              <FaStripe className="text-indigo-500 text-3xl" />
                              <Image
                                src={mastercard}
                                alt="mastercard"
                                className="w-[30px] h-[20px]"
                              />
                              <RiVisaFill className="text-blue-700 text-3xl" />
                            </div>

                            <form
                              className=" space-y-4"
                              onSubmit={handleSignUp}
                            >
                              {" "}
                              <div className="p-2">
                                <label className="block text-sm font-medium mb-1">
                                  Email
                                </label>
                                <Input
                                  type="email"
                                  placeholder="Enter your email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  className="w-full"
                                  required
                                />
                              </div>
                              <div className="p-2">
                                <label className="block text-sm font-medium mb-1">
                                  Password
                                </label>
                                <div className="relative w-full">
                                  <Input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                      setPassword(e.target.value)
                                    }
                                    className="w-full"
                                    required
                                  />
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                                    onClick={() =>
                                      setShowPassword((prev) => !prev)
                                    }
                                  >
                                    {showPassword ? (
                                      <Eye className="h-4 w-4" />
                                    ) : (
                                      <EyeOff className="h-4 w-4" />
                                    )}
                                  </Button>
                                </div>

                                <p className="text-sm text-gray-600 my-3 font-semibold">
                                  You can reset your password at anytime.
                                </p>
                              </div>
                              <Button
                                type="submit"
                                className="w-full mt-4 bg-gray-600 hover:bg-gray-500"
                              >
                                {isLoginLoading ? (
                                  <>
                                    <LoaderIcon className="animate-spin" />
                                  </>
                                ) : (
                                  <p>Sign up</p>
                                )}
                              </Button>
                            </form>
                            <br />
                            <br />
                          </ScrollArea>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Sign up</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle className="text-center">get access </DialogTitle>
                  <div>
                    <div className="w-full   bg-white ">
                      <Tabs defaultValue="createAccount" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="login">Login</TabsTrigger>
                          <TabsTrigger value="createAccount">
                            Register
                          </TabsTrigger>
                        </TabsList>
                        <TabsContent value="login" className="p-6 space-y-4">
                          <h2 className="text-2xl font-bold text-center">
                            Welcome back!
                          </h2>

                          <form className=" space-y-2" onSubmit={HandleSubmit}>
                            <div className="p-2">
                              <label className="block text-sm font-medium mb-1">
                                Email
                              </label>
                              <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full"
                                required
                              />
                            </div>
                            <div className="p-2">
                              <label className="block text-sm font-medium mb-1">
                                Password
                              </label>
                              <div className="relative w-full">
                                <Input
                                  type={showPassword ? "text" : "password"}
                                  placeholder="Enter your password"
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  className="w-full"
                                  required
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                                  onClick={() =>
                                    setShowPassword((prev) => !prev)
                                  }
                                >
                                  {showPassword ? (
                                    <Eye className="h-4 w-4" />
                                  ) : (
                                    <EyeOff className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>

                              <p className="text-gray-600 text-sm my-3 font-semibold">
                                Forgot your password?{" "}
                                <a
                                  href={instagramPageLink}
                                  className="text-emerald-600 underline"
                                >
                                  contact us.
                                </a>
                              </p>
                            </div>

                            <Button
                              type="submit"
                              className="w-full mt-4 bg-gray-600 hover:bg-gray-500"
                            >
                              {isLoginLoading ? (
                                <>
                                  <LoaderIcon className="animate-spin" />
                                </>
                              ) : (
                                <p>Login</p>
                              )}
                            </Button>
                          </form>
                        </TabsContent>
                        <TabsContent
                          value="createAccount"
                          className="p-6 space-y-4"
                        >
                          <ScrollArea className="h-[500px]">
                            <h2 className="text-xl font-bold text-center text-gray-800">
                              Sign up in seconds and get instant access to:
                            </h2>

                            {/* Features */}
                            <div className="flex justify-center">
                              <div className="bg-white shadow-md rounded-md p-3 w-full max-w-md space-y-2">
                                <div className="grid grid-cols-2 gap-1 md:gap-3">
                                  <Feature
                                    icon={
                                      <CircuitBoardIcon className="text-emerald-600" />
                                    }
                                    text="100+ Ready-to-use Schematics"
                                  />
                                  <Feature
                                    icon={
                                      <MessageCircleCodeIcon className="text-emerald-600" />
                                    }
                                    text="AI Tutor Assistance"
                                  />
                                  <Feature
                                    icon={
                                      <RiRobot2Line className="text-emerald-600" />
                                    }
                                    text="2000 AI Credits"
                                  />
                                  <Feature
                                    icon={<Book className="text-emerald-600" />}
                                    text="7 Exclusive eBooks"
                                  />
                                  <Feature
                                    icon={
                                      <CalculatorIcon className="text-emerald-600" />
                                    }
                                    text="Advanced Calculations & Formulas"
                                  />
                                  <Feature
                                    icon={
                                      <MdUpdate className="text-emerald-600" />
                                    }
                                    text="Regular Updates with New Circuits"
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Payment Options */}
                            <div className="flex justify-center my-3 gap-4 items-center">
                              <Image
                                src={securePayment}
                                alt="secure payment"
                                className="w-[50px] h-[30px]"
                              />
                              <FaStripe className="text-indigo-500 text-3xl" />
                              <Image
                                src={mastercard}
                                alt="mastercard"
                                className="w-[30px] h-[20px]"
                              />
                              <RiVisaFill className="text-blue-700 text-3xl" />
                            </div>

                            <form
                              className=" space-y-4"
                              onSubmit={handleSignUp}
                            >
                              {" "}
                              <div className="p-2">
                                <label className="block text-sm font-medium mb-1">
                                  Email
                                </label>
                                <Input
                                  type="email"
                                  placeholder="Enter your email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  className="w-full"
                                  required
                                />
                              </div>
                              <div className="p-2">
                                <label className="block text-sm font-medium mb-1">
                                  Password
                                </label>
                                <div className="relative w-full">
                                  <Input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                      setPassword(e.target.value)
                                    }
                                    className="w-full"
                                    required
                                  />
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    className="absolute right-1 top-1/2 -translate-y-1/2 h-auto p-1"
                                    onClick={() =>
                                      setShowPassword((prev) => !prev)
                                    }
                                  >
                                    {showPassword ? (
                                      <Eye className="h-4 w-4" />
                                    ) : (
                                      <EyeOff className="h-4 w-4" />
                                    )}
                                  </Button>
                                </div>

                                <p className="text-sm text-gray-600 my-3 font-semibold">
                                  You can reset your password at anytime.
                                </p>
                              </div>
                              <Button
                                type="submit"
                                className="w-full mt-4 bg-gray-600 hover:bg-gray-500"
                              >
                                {isLoginLoading ? (
                                  <>
                                    <LoaderIcon className="animate-spin" />
                                  </>
                                ) : (
                                  <p>Sign up</p>
                                )}
                              </Button>
                            </form>
                            <br />
                            <br />
                          </ScrollArea>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          )}
          {user ? (
            <Button onClick={logOut} variant="ghost" className="my-auto">
              <LogOutIcon />
            </Button>
          ) : null}
        </div>
        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" aria-label="Open navigation menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <DialogTitle></DialogTitle>
            <SheetContent side="right" className="p-6 bg-white">
              <nav aria-label="Mobile navigation">
                <ul className="grid gap-3 mt-10">
                  {links.map(({ href, label, icon, title }) => {
                    const isActive = pathname === href;
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          title={title}
                          className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                            isActive
                              ? "bg-slate-100 font-semibold"
                              : "hover:bg-slate-100"
                          }`}
                        >
                          {icon} {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {user ? (
                  <div className="flex justify-center gap-3 mt-8">
                    <p>
                      <span>
                        <MdAccountCircle />
                      </span>
                      {user?.email}
                    </p>
                    {user ? (
                      <Button
                        onClick={logOut}
                        variant="ghost"
                        className="my-auto"
                      >
                        <LogOutIcon />
                      </Button>
                    ) : null}
                  </div>
                ) : (
                  <div className="grid gap-3 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => router.push("/auth")}
                      aria-label="Register an account"
                    >
                      Sign up
                    </Button>
                    <Button
                      onClick={() => router.push("/auth")}
                      className="bg-emerald-600 hover:bg-emerald-500"
                      aria-label="Login to your account"
                    >
                      Login
                    </Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

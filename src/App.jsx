import { useState, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router";
import { SwitchTransition, CSSTransition } from "react-transition-group";
import emailjs from "@emailjs/browser";
import { useSnackbar } from "notistack";

import Menu from "./Components/Menu/Menu";
import MenuAlternative from "./Components/MenuAlternative/MenuAlternative";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Portfolio from "./Components/Portfolio/Portfolio";
import Error from "./Components/Error/Error";

import { contactData, contactHeader } from "./Data/contactData";
import { mailJSData } from "./Data/mailJSData";

import "./App.css";

const PAGE_TITLES = {
  "/": "Evans Poulakis",
  "/portfolio": "Portfolio - Evans Poulakis",
  "/about": "About - Evans Poulakis",
  "/contact": "Contact - Evans Poulakis",
};

// Each page gets its own DOM ref so CSSTransition never needs findDOMNode
// (removed in React 19). SwitchTransition passes its transition props through.
function PageTransition({ children, ...transitionProps }) {
  const nodeRef = useRef(null);
  return (
    <CSSTransition
      {...transitionProps}
      nodeRef={nodeRef}
      classNames="page"
      timeout={300}
      unmountOnExit
    >
      <div ref={nodeRef} className="page">
        {children}
      </div>
    </CSSTransition>
  );
}

export default function App() {
  const [width, setWdith] = useState(window.innerWidth);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();

  const pageTitle = PAGE_TITLES[location.pathname] ?? "Error - Evans Poulakis";

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  const openModal = (data) => {
    setModalOpen(true);
    setModalData(data);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    const handleWindowResize = () => {
      setWdith(window.innerWidth);
    };
    window.addEventListener("resize", handleWindowResize);

    const loaderTimeout = setTimeout(() => {
      setLoaded(true);
    }, 2000);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
      clearTimeout(loaderTimeout);
    };
  }, []);

  const validateContactData = () => {
    let errors = [];
    if (name.length === 0 || email.length === 0 || message.length === 0) {
      errors.push("Please fill all the required fields.");
      return errors;
    }

    if (!email.includes("@")) {
      errors.push("Email field must contain '@' symbol.");
    }

    return errors;
  };

  const handleOnContactSubmit = (e) => {
    e.preventDefault();

    const errors = validateContactData();

    if (validateContactData().length > 0) {
      errors.map((error) => {
        enqueueSnackbar(error);
        return null;
      });
      return;
    }

    emailjs
      .send(
        mailJSData.serviceId,
        mailJSData.templateId,
        {
          from_name: name,
          to_name: "Evans Poulakis",
          message: message,
          from_email: email,
        },
        { publicKey: mailJSData.publicKey }
      )
      .then(
        (response) => {
          enqueueSnackbar(
            "The message has been received, we will contact you soon."
          );

          setName("");
          setEmail("");
          setMessage("");
        },
        (err) => {
          // EmailJS rejects with { status, text }; text explains the failure
          console.error("EmailJS send failed:", err?.status, err?.text ?? err);
          enqueueSnackbar("An error has occured, please try again later.");
        }
      );
  };

  return (
    <div className="App">
      {width >= 950 ? <Menu /> : null}
      {width < 950 && location.pathname !== "/" ? (
        <MenuAlternative
          location={location}
          modalOpen={modalOpen}
          closeModal={closeModal}
        />
      ) : null}
      <SwitchTransition>
        <PageTransition key={location.pathname}>
          <Routes location={location.pathname}>
              <Route
                path="/"
                element={<Home width={width} loaded={loaded} />}
              />
              <Route path="/about" element={<About width={width} />} />
              <Route
                path="/contact"
                element={
                  <Contact
                    width={width}
                    data={contactData}
                    header={contactHeader}
                    name={name}
                    setName={setName}
                    email={email}
                    setEmail={setEmail}
                    message={message}
                    setMessage={setMessage}
                    handleOnContactSubmit={handleOnContactSubmit}
                  />
                }
              />
              <Route
                path="/portfolio"
                element={
                  <Portfolio
                    width={width}
                    openModal={openModal}
                    closeModal={closeModal}
                    modalOpen={modalOpen}
                    modalData={modalData}
                  />
                }
              />
              <Route path="*" element={<Error />} />
            </Routes>
        </PageTransition>
      </SwitchTransition>
    </div>
  );
}

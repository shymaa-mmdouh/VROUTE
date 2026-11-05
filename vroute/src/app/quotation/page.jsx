"use client";
import NavbarApp from "@/component/Navbar";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import "@/styles/GetDemo.css"
import Image from "next/image";
import img from "@/assets/getQoute.png"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register, resetStatus } from "@/store/getQuote";

export default function Quotation() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.getQuoteReducer);

  const emptyForm = { name: "", email: "", phone: "", shipment: "", details: "" };
  const [form, setForm] = useState(emptyForm);
  const { t } = useTranslation();


  function handelChange(ev) {
    const { name, value } = ev.target;
    setForm((prev) => ({
      ...prev, [name]: value
    }))

  };


  async function handelSubmit(e) {
    e.preventDefault();
    try {
      await dispatch(register(form)).unwrap();
      toast.success("Thank you! We'll contact you soon.");

      setForm(emptyForm);
    } catch (err) {
      toast.error("Something went wrong. Please try again.");

    }
  }



  useEffect(() => {
    return () => dispatch(resetStatus());
  }, [dispatch]);

  return (
    <div className="aDemo">
      <header>
        <NavbarApp />
      </header>

      <main className="container mx-auto ">
        <div className="title">
          <h1 className="demo-title">{t("getDemo.title")}</h1>
          {/* <p>{t("getDemo.subTitle")}</p> */}
        </div>

        <div className="get-demo-form">
          <div className="right-sec">
            <Image
              src={img}
              alt="Get Demo"
              width={500}
              height={400}
              sizes="(max-width: 900px) 100vw, 50vw"
              quality={75}
              className="demo-img"
            />
            {/* الكلام الذي تريدين وضعه فوق الصورة */}
            <div className="img-text">
              <h3>{t("getDemo.welcome")}</h3>
              <p>{t("getDemo.subTitle")}</p>
            </div>
          </div>

          <div className="form">
            <form onSubmit={handelSubmit} >
              <div className="top-part">
                <input type="text" name="name" placeholder={t("name")} className="form-input"
                  value={form.name} onChange={handelChange} required />

                <input type="email" name="email" placeholder="ex@mail.co" className="form-input"
                  value={form.email} onChange={handelChange} required
                />


                <input type="text" name="phone" placeholder={t("phone")} className="form-input"
                  value={form.phone} onChange={handelChange} required />


                <select name="shipment"
                  value={form.shipment}
                  onChange={handelChange}
                  required

                  className="form-input"
                >
                  <option value="" className="select-item">{t("selectService")}</option>
                  <option value="small">{t("smallShipp")}</option>
                  <option value="large">{t("largShipp")}</option>
                  <option value="freight">{t("truckDry")}</option>
                  <option value="refrigerated">{t("truckRefrigerated")}</option>
                </select>

                <textarea
                  rows="4"
                  name="details"
                  placeholder={t("details")}
                  className=" form-input"
                  onChange={handelChange}
                  required

                  value={form.details}
                />
              </div>

              <button type="submit" disabled={loading} className="submit-btn">
                {loading ? t("sending") : t("submit")}
              </button>




            </form>
          </div>
        </div>

      </main>

    </div>
  )
}

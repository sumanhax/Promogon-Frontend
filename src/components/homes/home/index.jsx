'use client';
import ScrollToTop from "@/hooks/scroll-to-top";
import Header from "@/layout/headers/header";
import AboutArea from "../../../common/about-area";
import FeatureArea from "./feature-area";
import HeroSlider from "./hero-slider";
import PriceArea from "./price-area";
import ProjectArea from "./project-area";
import RankArea from "./rank-area";
import ServicesArea from "./services-area";
import TestimonialArea from "./testimonial-area";
import Footer from "@/layout/footers/footer";
import MarqueeBrand from "./marquee-brand";
import HeroArea from "../home-5/hero-area";
// import HeroArea from "../home-4/hero-area";
import PaymentArea from "../home-2/payment-area";
import PaymentMethodArea from "../home-2/payment-method-area";
import FunFactArea from "../home-5/fun-fact-area";
import BlogArea from "../home-3/blog-area";
import ContactArea from "../home-4/contact-area";
import HeaderFive from "@/layout/headers/header-5";
import HeaderFour from "@/layout/headers/header-4";
import FooterFour from "@/layout/footers/footer-4";
import CustomHero from "./customHero";
import HeroAreaOld from "../home-5/hero-area copy";

const HomeOne = () => {
	const bgImage="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gradientBackground.png"
	
	return (
		<>
			{/* <Header /> */}
			<HeaderFour />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main className="fix" style={{backgroundImage: `url(${bgImage})`}}>
						{/* <HeroSlider /> */}
						{/* <HeroArea/> */}
						<HeroAreaOld/>
						<MarqueeBrand />
						<ServicesArea />
						<FunFactArea/>
						<AboutArea />
						{/* <FeatureArea /> */}
						<PaymentMethodArea/>
						<ProjectArea />
						{/* <TestimonialArea /> */}
						
						{/* <RankArea /> */}
						<BlogArea />
						<ContactArea/>
						{/* <PriceArea /> */}
					</main>
					<FooterFour />
					<ScrollToTop />
				</div>
			</div>
		</>
	);
};

export default HomeOne;

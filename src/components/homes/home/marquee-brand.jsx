import Marquee from "react-fast-marquee";

const MarqueeBrand = () => {
    const companyLogos = ["slack", "framer", "netflix", "google", "linkedin", "instagram", "facebook"];

    return (
        <>
            <div className="container">
                {/* <div className="row align-items-center bg-white"> */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-8">
                        {/* <h2 className="tp-section-title mb-3">Trusted by Leading Companies</h2> */}
                        <p className="fw-bold">Trusted by leading brands, including —</p>

                    </div>
                </div>
                <div style={{ backgroundColor: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '50' , marginBottom: '150px', marginTop:'20px'}}>
                    <Marquee
                        speed={20}
                        gradient={true}
                        gradientColor={['#fff', '#fff']}
                        gradientWidth={200}
                        pauseOnHover={false}
                        loop={0}
                        autoFill={true}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                    >
                        {companyLogos.map((company, index) => (
                            <div key={index} className="mx-8">
                                <img
                                    src={`https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/companyLogo/${company}.svg`}
                                    alt={company}
                                    className="h-20 w-auto object-contain"
                                    draggable={false}
                                />
                            </div>
                        ))}
                    </Marquee>

                </div>
            </div>

        </>
    );
};

export default MarqueeBrand;

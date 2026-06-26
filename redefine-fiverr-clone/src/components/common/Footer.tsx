"use client";

import React from 'react';

const footerLinks = [
    {
        title: "Categories",
        links: ["Graphics & Design", "Digital Marketing", "Writing & Translation", "Video & Animation", "Music & Audio", "Programming & Tech", "AI Services", "Consulting", "Data", "Business", "Personal Growth & Hobbies", "Photography", "Finance", "End-to-End Projects", "Service Catalog"]
    },
    {
        title: "For Clients",
        links: ["How RealEstate Club Works", "Customer Success Stories", "Quality Guide", "RealEstate Club Guides", "RealEstate Club Answers", "Browse Freelance By Skill"]
    },
    {
        title: "For Freelancers",
        links: ["Become a RealEstate Club Freelancer", "Become an Agency", "Community Hub", "Forum", "Events"]
    },
    {
        title: "Business Solutions",
        links: ["RealEstate Club Pro", "Project Management Service", "Expert Sourcing Service", "ClearVoice - Content Marketing", "AutoDS - Dropshipping Tool", "Digis - Software Development", "AI store builder", "RealEstate Club Logo Maker", "Contact Sales"]
    },
    {
        title: "Company",
        links: ["About RealEstate Club", "Help Center", "Trust & Safety", "Social Impact", "Careers", "Terms of Service", "Privacy Policy", "Do not sell or share my personal information", "Partnerships", "Creator Network", "Affiliates", "Invite a Friend", "Press & News", "Investor Relations"]
    }
];

const Footer = () => {
    return (
        <footer className="w-full border-t border-gray-200 bg-white pt-10 pb-10">
            <div className="mx-auto max-w-[1400px] px-6">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
                    {footerLinks.map((column, index) => (
                        <div key={index} className="space-y-6">
                            <h4 className="text-[16px] font-bold text-[#222325]">{column.title}</h4>
                            <ul className="space-y-4">
                                {column.links.map((link, lIndex) => (
                                    <li key={lIndex}>
                                        <a href="#" className="text-[14px] text-[#222325] transition-colors hover:underline">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex flex-col items-center justify-between border-t border-gray-200 pt-8 md:flex-row gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <span className="text-[22px] font-bold tracking-tight text-[#404145]">
                            RealEstate Club<span className="text-[#1dbf73]">.</span>
                        </span>
                        <p className="text-[14px] text-[#b5b6ba]">© RealEstate Club. 2026</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 md:gap-10">
                        <ul className="flex items-center gap-4 text-[#74767e]">
                            <li><a href="#" className="hover:text-[#222325] transition-colors"><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11 5.184v5.441A4.875 4.875 0 1 1 7.25 5.88v2.373a2.625 2.625 0 1 0 1.5 2.372V.5H11a3.75 3.75 0 0 0 3.75 3.75V6.5A5.98 5.98 0 0 1 11 5.184"></path></svg></a></li>
                            <li><a href="#" className="hover:text-[#222325] transition-colors"><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 5.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m0-1.5a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5m4.875-.188a.938.938 0 1 1-1.876-.001.938.938 0 0 1 1.876 0M8 2c-1.856 0-2.158.005-3.022.043-.588.028-.982.107-1.348.25-.326.125-.56.276-.81.526a2.2 2.2 0 0 0-.528.811c-.142.367-.222.761-.249 1.348C2.005 5.806 2 6.096 2 8c0 1.856.005 2.158.043 3.021.028.588.107.983.249 1.348.127.326.278.562.527.81.252.253.487.403.81.528.37.143.764.223 1.35.25C5.805 13.995 6.095 14 8 14c1.856 0 2.158-.005 3.021-.043.587-.028.982-.107 1.348-.25.326-.125.562-.277.81-.526a2.2 2.2 0 0 0 .528-.81c.143-.37.223-.764.25-1.35C13.995 10.195 14 9.905 14 8c0-1.856-.005-2.158-.043-3.021-.028-.587-.107-.983-.25-1.35a2.2 2.2 0 0 0-.526-.81 2.2 2.2 0 0 0-.811-.527c-.367-.142-.761-.222-1.348-.249C10.194 2.005 9.904 2 8 2M8 .5c2.037 0 2.292.007 3.092.045.798.037 1.342.163 1.82.349.495.19.912.448 1.33.865.415.417.673.835.864 1.329.185.477.312 1.022.349 1.82.036.8.045 1.055.045 3.092s-.008 2.292-.045 3.092c-.037.798-.164 1.342-.349 1.82-.19.495-.448.912-.865 1.33a3.7 3.7 0 0 1-1.328.864c-.479.185-1.023.312-1.821.349-.8.036-1.055.045-3.092.045s-2.292-.008-3.092-.045c-.798-.037-1.342-.164-1.82-.349a3.7 3.7 0 0 1-1.33-.865 3.7 3.7 0 0 1-.864-1.328c-.186-.479-.311-1.023-.349-1.821C.509 10.292.5 10.037.5 8s.007-2.292.045-3.092c.037-.799.163-1.342.349-1.82a3.7 3.7 0 0 1 .865-1.33A3.7 3.7 0 0 1 3.088.895C3.566.708 4.108.583 4.908.545 5.708.509 5.963.5 8 .5"></path></svg></a></li>
                            <li><a href="#" className="hover:text-[#222325] transition-colors"><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.28 13.283h-2.222V9.802c0-.83-.017-1.898-1.157-1.898-1.158 0-1.335.903-1.335 1.837v3.542H6.344V6.125h2.134v.976h.029c.298-.563 1.023-1.157 2.106-1.157 2.25 0 2.667 1.482 2.667 3.41zM3.835 5.146c-.715 0-1.29-.58-1.29-1.291a1.288 1.288 0 1 1 2.58 0c0 .712-.578 1.29-1.29 1.29m1.113 8.137H2.722V6.125h2.227zM14.391.5H1.607C.995.5.5.984.5 1.58v12.84c0 .597.495 1.08 1.107 1.08h12.782c.611 0 1.111-.483 1.111-1.08V1.58C15.5.985 15 .5 14.389.5z"></path></svg></a></li>
                            <li><a href="#" className="hover:text-[#222325] transition-colors"><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 1.333A6.667 6.667 0 0 0 6.96 14.586V9.927H5.266V8H6.96V6.531c0-1.67.995-2.594 2.518-2.594.73 0 1.492.13 1.492.13v1.641h-.84c-.828 0-1.087.514-1.087 1.041V8h1.85l-.296 1.927H9.042v4.659A6.668 6.668 0 0 0 8.001 1.333"></path></svg></a></li>
                            <li><a href="#" className="hover:text-[#222325] transition-colors"><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M9.025.57a7.502 7.502 0 0 0-4.027 14.306 5.8 5.8 0 0 1 .122-1.719c.138-.629.972-4.097.972-4.097a2.8 2.8 0 0 1-.244-1.183c0-1.114.643-1.945 1.443-1.945a1 1 0 0 1 1.006 1.131c0 .675-.433 1.697-.66 2.655a1.158 1.158 0 0 0 1.181 1.442c1.424 0 2.378-1.823 2.378-3.976 0-1.65-1.093-2.885-3.107-2.885a3.56 3.56 0 0 0-3.698 3.595 2.22 2.22 0 0 0 .486 1.477.36.36 0 0 1 .122.416c-.035.138-.122.467-.156.589a.265.265 0 0 1-.382.19c-1.039-.416-1.528-1.558-1.528-2.862 0-2.135 1.789-4.692 5.366-4.692 2.847 0 4.739 2.083 4.739 4.31 0 2.932-1.632 5.137-4.045 5.137a2.15 2.15 0 0 1-1.84-.935s-.434 1.737-.52 2.066a6 6 0 0 1-.763 1.598 7.2 7.2 0 0 0 2.134.312 7.49 7.49 0 0 0 7.497-7.502A7.5 7.5 0 0 0 9.025.571"></path></svg></a></li>
                            <li><a href="#" className="hover:text-[#222325] transition-colors"><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="m12.313 1.22-3.79 4.333-3.277-4.332H.5l5.671 7.415L.796 14.78h2.302l4.148-4.74 3.625 4.74H15.5L9.588 6.964l5.026-5.743zm-.807 12.183L3.186 2.525h1.368l8.227 10.878z"></path></svg></a></li>
                        </ul>

                        <div className="flex items-center gap-6">
                            <button className="flex items-center gap-2 text-[14px] font-bold text-[#74767e] hover:text-[#222325] transition-colors">
                                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                                    <path d="M9 1C4.58875 1 1 4.58875 1 9C1 13.4113 4.58875 17 9 17C13.4113 17 17 13.4113 17 9C17 4.58875 13.4113 1 9 1ZM8.53125 4.92676C7.81812 4.89612 7.11218 4.7959 6.43811 4.63293C6.54578 4.37781 6.6626 4.13281 6.78857 3.90063C7.30542 2.94824 7.93994 2.27991 8.53125 2.03784V4.92676ZM8.53125 5.86499V8.53125H5.60339C5.64465 7.4906 5.82202 6.45752 6.11536 5.51782C6.8927 5.71362 7.70874 5.83215 8.53125 5.86499ZM8.53125 9.46875V12.135C7.70874 12.1678 6.8927 12.2864 6.11536 12.4822C5.82202 11.5425 5.64465 10.5094 5.60339 9.46875H8.53125ZM8.53125 13.0732V15.9622C7.93994 15.7201 7.30542 15.0518 6.78857 14.0994C6.6626 13.8672 6.54578 13.6222 6.43811 13.3671C7.11218 13.2041 7.81799 13.1039 8.53125 13.0732ZM9.46875 13.0732C10.1819 13.1039 10.8878 13.2041 11.5619 13.3671C11.4542 13.6222 11.3374 13.8672 11.2114 14.0994C10.6946 15.0518 10.0601 15.7201 9.46875 15.9622V13.0732ZM9.46875 12.135V9.46875H12.3966C12.3553 10.5094 12.178 11.5425 11.8846 12.4822C11.1073 12.2864 10.2913 12.1678 9.46875 12.135ZM9.46875 8.53125V5.86499C10.2913 5.83215 11.1073 5.71362 11.8846 5.51782C12.178 6.45752 12.3553 7.4906 12.3966 8.53125H9.46875ZM9.46875 4.92676V2.03784C10.0601 2.27991 10.6946 2.94824 11.2114 3.90063C11.3374 4.13281 11.4542 4.37781 11.5619 4.63293C10.8878 4.7959 10.1819 4.89612 9.46875 4.92676ZM12.0354 3.45349C11.8007 3.02087 11.5457 2.63953 11.2769 2.31421C12.2141 2.63428 13.0631 3.14636 13.7771 3.8031C13.3699 4.02124 12.931 4.21069 12.4694 4.36902C12.3384 4.0509 12.1936 3.74487 12.0354 3.45349ZM5.9646 3.45349C5.8064 3.74487 5.66162 4.0509 5.53064 4.36902C5.06897 4.21069 4.63013 4.02112 4.2229 3.8031C4.93689 3.14636 5.78589 2.63428 6.72314 2.31421C6.45435 2.63953 6.19946 3.02075 5.9646 3.45349ZM5.2135 5.25012C4.89355 6.27368 4.70544 7.38953 4.66492 8.53125H1.95349C2.05383 7.00769 2.63892 5.61438 3.5564 4.50525C4.06555 4.79724 4.62317 5.047 5.2135 5.25012ZM4.66492 9.46875C4.70544 10.6106 4.89355 11.7263 5.2135 12.7499C4.62317 12.953 4.06555 13.2028 3.5564 13.4948C2.63892 12.3856 2.05383 10.9923 1.95349 9.46875H4.66492ZM5.53064 13.631C5.66162 13.9491 5.8064 14.2551 5.9646 14.5465C6.19946 14.9791 6.45435 15.3605 6.72314 15.6858C5.78589 15.3657 4.93689 14.8536 4.22302 14.1969C4.63 13.9789 5.06897 13.7893 5.53064 13.631ZM12.0354 14.5465C12.1936 14.2551 12.3384 13.9491 12.4694 13.631C12.931 13.7893 13.3699 13.9789 13.7771 14.1969C13.0631 14.8536 12.2141 15.3657 11.2769 15.6858C11.5457 15.3605 11.8005 14.9792 12.0354 14.5465ZM12.7865 12.7499C13.1064 11.7263 13.2946 10.6105 13.3351 9.46875H16.0465C15.9462 10.9923 15.3611 12.3856 14.4436 13.4948C13.9344 13.2028 13.3768 12.953 12.7865 12.7499ZM13.3351 8.53125C13.2946 7.3894 13.1064 6.27368 12.7865 5.25012C13.3768 5.047 13.9344 4.79724 14.4436 4.50525C15.3611 5.61438 15.9462 7.00769 16.0465 8.53125H13.3351Z"></path>
                                </svg>
                                English
                            </button>
                            <button className="text-[14px] font-bold text-[#74767e] hover:text-[#222325] transition-colors">
                                ₹ INR
                            </button>
                            <button className="hover:text-[#222325] text-[#74767e] transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 16 16"><g clipPath="url(#accessibility_svg__a)"><path d="M8 5a.375.375 0 1 0 0-.75A.375.375 0 0 0 8 5"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6.5 11.375 8 9.125m0 0 1.5 2.25M8 9.125v-1.5m0 0 2.25-.75M8 7.625l-2.25-.75M1.25 8a6.75 6.75 0 1 0 13.5 0 6.75 6.75 0 0 0-13.5 0m7.125-3.375a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0"></path></g><defs><clipPath id="accessibility_svg__a"><path d="M0 0h16v16H0z"></path></clipPath></defs></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

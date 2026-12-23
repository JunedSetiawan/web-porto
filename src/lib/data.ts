import type { IconName } from './icons.ts';

export const profile = {
	fullName: 'Juned Setiawan Suyadi',
	email: 'junedhayko502@gmail.com',
	whatsapp: { display: '+62 823-6526-5904', url: 'https://wa.me/6282365265904' },
	location: 'Ponorogo, Indonesia',
	photo: '/media/profile.webp'
};

export const navItems = [
	{ id: 'about', label: 'About' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'work', label: 'Work' },
	{ id: 'skills', label: 'Skills' },
	{ id: 'contact', label: 'Contact' }
];

export const socials: { label: string; href: string; icon: IconName }[] = [
	{ label: 'GitHub', href: 'https://github.com/JunedSetiawan', icon: 'github' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/junedsetiawan502', icon: 'linkedin' },
	{ label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' }
];

export const roles = [
	'Full-stack Development & API Integrations',
	'SaaS web applications',
	'Admin Dashboards CMS',
	'CI/CD & server automation'
];

export const stats = [
	{ value: 2, suffix: '+', label: 'years of experience' },
	{ value: 11, suffix: '+', label: 'projects completed' },
	{ value: 18, suffix: '', label: 'technologies used' },
	{ value: 2, suffix: '', label: 'certifications' }
];

export const about = [
	"I'm a full-stack developer based in Ponorogo, Indonesia, and a skilled Laravel developer with a background in web application development and a passion for creating efficient and innovative solutions. I'm experienced in database design and teamwork, and I'm continuously learning the latest technology. It all started with a fascination for computers, which led me to study Informatics Engineering at Politeknik Elektronika Negeri Surabaya, where I graduated with a GPA of 3.61.",
	'Today I have over two years of professional and freelance experience, and I currently work at Iconix Software. There I led the Laravel 12 rebuild of a multi-branch beauty clinic management SaaS: migrating legacy data, building modules such as the front desk, integrating SatuSehat, Accurate, payment gateways, and WhatsApp, and automating deployments across multiple servers.'
];

export type Job = {
	period: string;
	title: string;
	role: string;
	current?: boolean;
	description: string;
	bullets?: string[];
};

export const experience: Job[] = [
	{
		period: 'Aug 2025 to present',
		title: 'Iconix Software',
		role: 'Full-stack developer, Laravel, server and DevOps',
		current: true,
		description:
			'Main developer behind a clinic SaaS used by many clinics across several production servers, from database to deployment.',
		bullets: [
			'Redesigned the schema and migrated years of legacy clinic and finance data into Laravel 12',
			'Built registration, queues, medical records, prescriptions, and a cashier with promos and deposits',
			'Developed pharmacy and warehouse stock plus a double-entry finance module with Excel and PDF reports',
			'Integrated SatuSehat, Accurate Online, Xendit, Midtrans, WhatsApp, and S3 storage',
			'Added real-time notifications with Reverb, queues, role permissions, and patient data encryption',
			'Automated CI/CD with GitHub Actions, plus Bash scripts for provisioning, backups, and hardening'
		]
	},
	{
		period: 'May 2024 to Jul 2025',
		title: 'Freelance Web Developer',
		role: 'Laravel and Next.js front-end web developer',
		description:
			'Built the front end of company profile and marketing websites for freelance clients with Laravel and Next.js, together with a friend who handled the back end and the CMS.',
		bullets: [
			'Turned designs into responsive pages with Laravel Blade, Tailwind CSS, and Alpine.js',
			'Built animated websites with Next.js, React, and Framer Motion',
			'Built the CMS form controls and pages on top of the back end made by my friend',
			'Fixed bugs and improved the CMS dashboard together with the back-end developer'
		]
	},
	{
		period: 'Sep 2024 to Feb 2025',
		title: 'University Internship',
		role: 'Full-stack Laravel developer and database designer, SMP Negeri 1 Ponorogo',
		description:
			'Six-month internship from my diploma program at a junior high school, where I designed the database and built SIBKA ZAPO, the school counseling (BK) information system, end to end for admins, counselors, and students.',
		bullets: [
			'Designed the relational database for students, classes, school years, semesters, attendance, and counseling records',
			'Built the full Laravel app with Splade and DaisyUI, including Excel import of student data and PDF attendance exports',
			'Sent WhatsApp alerts to parents for every absence through the Fonnte API',
			'Built one-on-one counseling chat between counselors and students, with access control for three roles'
		]
	},
	{
		period: 'Jan to Jun 2021',
		title: 'Vocational School Internship',
		role: 'PHP web developer, One-Stop Investment and Integrated Services Agency (DPMPTSP)',
		description:
			'Created a survey information system web application to replace the surveys that registrants at the office filled in on Google Forms. Gained hands-on experience in government sector web development and user requirement analysis.',
		bullets: [
			'Developed a complete survey information system from scratch',
			'Replaced the manual Google Forms process with an automated web system',
			'Collaborated with government office staff for requirements gathering',
			'Improved office efficiency through digital transformation'
		]
	}
];

const certificateFolder =
	'https://drive.google.com/drive/folders/1ReMLP1LAa3V2hc1PEaTqRGm6YdPkFvrv';

export const education = [
	{
		period: '2022 to 2025',
		title: 'Politeknik Elektronika Negeri Surabaya',
		detail: 'D3 Informatics Engineering',
		note: 'GPA 3.61 / 4.00'
	},
	{
		period: '2019 to 2022',
		title: 'SMK Negeri 1 Jenangan Ponorogo',
		detail: 'Vocational high school, software engineering'
	}
];

export const certificates = [
	{
		year: '2022',
		title: 'Competency Test Certificate',
		detail: 'Rated "Very Competent" in software engineering',
		href: certificateFolder
	},
	{
		year: '2021',
		title: 'KKSI Smart School',
		detail: 'Data science competition',
		href: certificateFolder
	}
];

export type Skill = {
	name: string;
	icon: string;
	/** Extra classes for logos too dark to read on the dark theme. */
	onDark?: 'dark:invert dark:hue-rotate-180' | 'dark:brightness-160';
};

/** Two marquee rows, sliding in opposite directions. */
export const skillRows: Skill[][] = [
	[
		{ name: 'Laravel', icon: '/media/logos/laravel.svg' },
		{
			name: 'Tailwind CSS',
			icon: '/media/logos/tailwind-css.svg'
		},
		{ name: 'MySQL', icon: '/media/logos/mysql.svg', onDark: 'dark:brightness-160' },
		{ name: 'JavaScript', icon: '/media/logos/javascript.svg' },
		{ name: 'Git', icon: '/media/logos/git.svg' },
		{ name: 'Node.js', icon: '/media/logos/node-js.svg' },
		{ name: 'PostgreSQL', icon: '/media/logos/postgresql.svg' },
		{ name: 'Bootstrap', icon: '/media/logos/bootstrap.svg' },
		{ name: 'Postman', icon: '/media/logos/postman.svg' }
	],
	[
		{ name: 'HTML5', icon: '/media/logos/html5.svg' },
		{ name: 'CSS3', icon: '/media/logos/css3.svg' },
		{ name: 'jQuery', icon: '/media/logos/jquery.svg', onDark: 'dark:brightness-160' },
		{
			name: 'Next.js',
			icon: '/media/logos/next-js.svg',
			onDark: 'dark:invert dark:hue-rotate-180'
		},
		{
			name: 'AdonisJS',
			icon: '/media/logos/adonisjs.svg',
			onDark: 'dark:invert dark:hue-rotate-180'
		},
		{
			name: 'Express.js',
			icon: '/media/logos/express-js.svg',
			onDark: 'dark:invert dark:hue-rotate-180'
		},
		{
			name: 'Prisma',
			icon: '/media/logos/prisma.svg',
			onDark: 'dark:invert dark:hue-rotate-180'
		},
		{ name: 'Refine.dev', icon: '/media/logos/refine.svg' },
		{
			name: 'Insomnia',
			icon: '/media/logos/insomnia.svg'
		}
	]
];

export const expertise = [
	{
		title: 'Development',
		text: 'Full stack development, database design and optimization, Git, responsive web design'
	},
	{
		title: 'Tools and workflow',
		text: 'VS Code and PhpStorm, Postman API testing, DataGrip, Figma and Whimsical'
	},
	{
		title: 'Methodologies',
		text: 'Agile, test-driven development, clean code principles, MVC architecture'
	}
];

export type Project = {
	title: string;
	/** Short line for the slider; `description` is the full text in the modal. */
	summary: string;
	image: string;
	category: string;
	tech: string[];
	status: 'Completed' | 'Live';
	description: string;
	screenshots?: { image: string; title: string }[];
	links: { github?: string; demo?: string };
};

export const projects: Project[] = [
	{
		title: 'SI-PEKA',
		summary:
			'Records violations, awards, counseling, and home visits, with recaps and filters, installable as a PWA.',
		image: '/media/si-peka/dashboard.webp',
		category: 'Information System',
		tech: ['Next.js', 'Refine.dev', 'AdonisJS', 'RBAC', 'PWA', 'PostgreSQL'],
		status: 'Completed',
		description:
			'A counseling (BK) records system for a school. Staff manage the school regulations and record student violations, order awards, counseling sessions, home visits, and student calls, each filterable by class and student. Awards go through an approval step, and a home visit is sent to the parents, who approve or reject it from a link while the teacher who planned it is notified on WhatsApp through Fonnte. The dashboard shows charts per school year, and the recap pages summarize violations and awards per class, semester, and year, with a monthly violation report and a list of problematic students. Admins, teachers, and students each get their own view, and the app can be installed as a PWA. The front end is built with Next.js, Refine, and Ant Design; the back end is an AdonisJS API with role-based access and a PostgreSQL database.',
		screenshots: [
			{ image: '/media/si-peka/landing.webp', title: 'Landing Page' },
			{ image: '/media/si-peka/login.webp', title: 'Login Page' },
			{ image: '/media/si-peka/dashboard.webp', title: 'Dashboard' },
			{ image: '/media/si-peka/dashboard-violations.webp', title: 'Violation Charts' },
			{ image: '/media/si-peka/users.webp', title: 'User Management' },
			{ image: '/media/si-peka/regulations.webp', title: 'School Regulations' },
			{ image: '/media/si-peka/violations.webp', title: 'Student Violations' },
			{ image: '/media/si-peka/violation-create.webp', title: 'Record Violation Form' },
			{ image: '/media/si-peka/violations-monthly-report.webp', title: 'Monthly Violation Report' },
			{ image: '/media/si-peka/violations-problematic.webp', title: 'Problematic Students' },
			{ image: '/media/si-peka/awards.webp', title: 'Order Awards' },
			{ image: '/media/si-peka/award-create.webp', title: 'Add Award Form' },
			{ image: '/media/si-peka/counselings.webp', title: 'Counseling Records' },
			{ image: '/media/si-peka/counseling-create.webp', title: 'Add Counseling Form' },
			{ image: '/media/si-peka/home-visits.webp', title: 'Home Visits' },
			{ image: '/media/si-peka/home-visit-detail.webp', title: 'Home Visit Detail' },
			{ image: '/media/si-peka/parent-approval.webp', title: 'Parent Visit Approval' },
			{ image: '/media/si-peka/student-calls.webp', title: 'Student Calls' },
			{ image: '/media/si-peka/student-call-create.webp', title: 'Student Call Form' },
			{ image: '/media/si-peka/recap-class.webp', title: 'Class Recap' },
			{ image: '/media/si-peka/recap-semester.webp', title: 'Semester Recap' },
			{ image: '/media/si-peka/recap-yearly.webp', title: 'Yearly Recap' },
			{ image: '/media/si-peka/teacher-dashboard.webp', title: 'Teacher Dashboard' },
			{ image: '/media/si-peka/student-dashboard.webp', title: 'Student Dashboard' },
			{ image: '/media/si-peka/mobile-student-dashboard.webp', title: 'Mobile View' }
		],
		links: { github: 'https://github.com/JunedSetiawan/fe-simbah-bk' }
	},
	{
		title: 'Gallimard Asia',
		summary:
			'Marketing platform website for hospitality, with solution, travel segment, and blog pages. I built the entire front end.',
		image: '/media/freelance/gallimard-asia-home.webp',
		category: 'Corporate Website',
		tech: ['Laravel', 'Tailwind CSS', 'Alpine.js'],
		status: 'Live',
		description:
			'Freelance project for a hospitality and travel marketing platform, made together with a friend. I was responsible for the entire front end: the landing page, the multi-level navigation, and the many pages for solutions, travel segments, advertising channels, pricing, and the blog, all responsive. My friend built the entire back end.',
		screenshots: [
			{ image: '/media/freelance/gallimard-asia-home.webp', title: 'Home Page' },
			{ image: '/media/freelance/gallimard-asia-platform.webp', title: 'Platform Page' },
			{ image: '/media/freelance/gallimard-asia-concierge.webp', title: 'AI Concierge Page' },
			{ image: '/media/freelance/gallimard-asia-destinations.webp', title: 'Destinations Page' },
			{ image: '/media/freelance/gallimard-asia-pricing.webp', title: 'Pricing Page' },
			{ image: '/media/freelance/gallimard-asia-blogs.webp', title: 'Blog Page' }
		],
		links: { demo: 'https://gallimardasia.com/' }
	},
	{
		title: 'WebVaultSystems',
		summary:
			'Animated website for a digital agency, with service pages and a project estimate form. I built the entire front end.',
		image: '/media/freelance/webvault-home.webp',
		category: 'Corporate Website',
		tech: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
		status: 'Live',
		description:
			'Freelance project for a digital commerce and IT services company, made together with a friend. I was responsible for the entire front end: the animated home page, the individual service pages, the company pages, and the project estimate form, all responsive. My friend built the entire back end.',
		screenshots: [
			{ image: '/media/freelance/webvault-home.webp', title: 'Home Page' },
			{ image: '/media/freelance/webvault-home-services.webp', title: 'Services Section' },
			{ image: '/media/freelance/webvault-services.webp', title: 'Services Page' },
			{ image: '/media/freelance/webvault-webdev.webp', title: 'Web Development Page' },
			{ image: '/media/freelance/webvault-about.webp', title: 'About Page' },
			{ image: '/media/freelance/webvault-estimate.webp', title: 'Project Estimate Page' }
		],
		links: { demo: 'https://webvaultsystems.com/' }
	},
	{
		title: 'Waroenk Kasir POS',
		summary:
			'A point of sale app for small food stalls, with a stock-checked cart, several payment methods, thermal receipts, and sales reports.',
		image: '/media/waroenk-kasir-pos/cashier-cart.webp',
		category: 'Web Application',
		tech: ['Laravel', 'Alpine.js', 'Tailwind CSS', 'SQLite'],
		status: 'Completed',
		description:
			'A cashier app for a small food stall. The cashier picks menu items by category into a cart that checks stock, then completes the order with a table number, a tax in percent or rupiah, and payment by cash, debit, credit, QRIS, or transfer, with the change calculated automatically. Every transaction prints an 80 mm thermal receipt. The dashboard shows daily sales, a seven-day revenue chart, best-selling products, and low stock, and the transaction log can be filtered by date and payment method and exported to CSV. Users, roles, and permissions are managed with Spatie Permission, and the store details on the receipt are editable from the settings page.',
		screenshots: [
			{ image: '/media/waroenk-kasir-pos/cashier-cart.webp', title: 'Cashier Page' },
			{ image: '/media/waroenk-kasir-pos/cashier-checkout.webp', title: 'Checkout Form' },
			{ image: '/media/waroenk-kasir-pos/cashier-receipt.webp', title: 'Payment Receipt' },
			{ image: '/media/waroenk-kasir-pos/dashboard.webp', title: 'Dashboard' },
			{ image: '/media/waroenk-kasir-pos/dark-dashboard.webp', title: 'Dashboard Dark Mode' },
			{ image: '/media/waroenk-kasir-pos/transactions.webp', title: 'Transaction Log' },
			{ image: '/media/waroenk-kasir-pos/transactions-detail.webp', title: 'Transaction Detail' },
			{ image: '/media/waroenk-kasir-pos/products.webp', title: 'Product Management' },
			{ image: '/media/waroenk-kasir-pos/roles-edit.webp', title: 'Role Permissions' },
			{ image: '/media/waroenk-kasir-pos/settings.webp', title: 'Store Settings' },
			{ image: '/media/waroenk-kasir-pos/login.webp', title: 'Login Page' }
		],
		links: { github: 'https://github.com/JunedSetiawan/waroenk-kasir-pos' }
	},
	{
		title: 'SIBKA ZAPO',
		summary:
			'A school counseling system for a junior high school, with attendance, student records, counseling materials, and one-on-one counseling chat.',
		image: '/media/kp-project/dashboard.webp',
		category: 'Information System',
		tech: ['Laravel', 'Splade', 'DaisyUI', 'MySQL'],
		status: 'Completed',
		description:
			"A counseling (BK) information system for SMP Negeri 1 Ponorogo, built during my six-month university internship (Sep 2024 to Feb 2025), where I was the full-stack developer and database designer. Admins manage students, teachers, classes, school years, and semesters, import student data from Excel, and keep each student's class history as they move up a grade. Homeroom teachers take attendance per class (present, sick, permit, or absent); every absence sends a WhatsApp message to the parents through Fonnte, and the attendance history can be viewed by date and exported to PDF. Counselors record student achievements and violations, publish classical guidance materials for grades 7, 8, and 9 per semester, and follow up information reports sent through a public form. Each class has a counselor in charge for one-on-one counseling through a chat room between the counselor and the student. There are three roles: admin, counselor, and student.",
		screenshots: [
			{ image: '/media/kp-project/public-home.webp', title: 'Landing Page' },
			{ image: '/media/kp-project/public-report-form.webp', title: 'Public Report Form' },
			{ image: '/media/kp-project/login.webp', title: 'Login Page' },
			{ image: '/media/kp-project/dashboard.webp', title: 'Dashboard' },
			{ image: '/media/kp-project/student.webp', title: 'Student Data' },
			{ image: '/media/kp-project/student-create.webp', title: 'Add Student Form' },
			{ image: '/media/kp-project/student-detail.webp', title: 'Student Detail' },
			{ image: '/media/kp-project/student-delete-confirm.webp', title: 'Delete Confirmation' },
			{ image: '/media/kp-project/teacher.webp', title: 'Teacher Data' },
			{ image: '/media/kp-project/classroom.webp', title: 'Classes' },
			{ image: '/media/kp-project/school-year.webp', title: 'School Years' },
			{ image: '/media/kp-project/user.webp', title: 'User Accounts' },
			{ image: '/media/kp-project/attendance-fill-selected.webp', title: 'Class Attendance' },
			{ image: '/media/kp-project/attendance-history-dates.webp', title: 'Attendance by Date' },
			{ image: '/media/kp-project/attendance-history-detail.webp', title: 'Attendance History' },
			{ image: '/media/kp-project/student-class-history.webp', title: 'Class History' },
			{ image: '/media/kp-project/achievement.webp', title: 'Student Achievements' },
			{ image: '/media/kp-project/violation.webp', title: 'Student Violations' },
			{ image: '/media/kp-project/information-service.webp', title: 'Information Reports' },
			{ image: '/media/kp-project/individual-service.webp', title: 'Individual Counseling' },
			{ image: '/media/kp-project/individual-service-chat.webp', title: 'Counseling Chat' },
			{ image: '/media/kp-project/material.webp', title: 'Counseling Materials' },
			{ image: '/media/kp-project/classical-grade-7.webp', title: 'Classical Guidance Materials' },
			{ image: '/media/kp-project/student-role-dashboard.webp', title: 'Student Dashboard' },
			{ image: '/media/kp-project/dark-dashboard.webp', title: 'Dark Mode' }
		],
		links: {}
	},
	{
		title: 'Zera Dashboard Laravel',
		summary:
			'An open source starter dashboard for Laravel, with ready-made components, several helpers, and documentation.',
		image: '/media/pr-image/zeralight.png',
		category: 'Web Application',
		tech: ['Laravel', 'Splade', 'DaisyUI', 'MySQL'],
		status: 'Completed',
		description:
			'An open source starter template dashboard for Laravel, built on the Splade package and Daisy UI components. It comes with several components, an attractive dashboard design, helpers that speed up development, and documentation, made with the help of my colleagues.',
		screenshots: [
			{ image: '/media/pr-image/zeralogin.png', title: 'Login Page' },
			{ image: '/media/pr-image/zeralight.png', title: 'Light Mode' },
			{ image: '/media/pr-image/zeradark.png', title: 'Dark Mode' },
			{ image: '/media/pr-image/zeraprofile.png', title: 'Profile Page' },
			{ image: '/media/pr-image/zerafitur.png', title: 'Components & Helper' }
		],
		links: { github: 'https://github.com/JunedSetiawan/zera-dashboard' }
	},
	{
		title: 'Survey Information System',
		summary:
			'Survey management for a government investment office, with date and answer filters and exportable daily or weekly reports.',
		image: '/media/pr-image/dashsurvei.png',
		category: 'Information System',
		tech: ['PHP', 'MySQL', 'Bootstrap', 'Chart.js'],
		status: 'Completed',
		description:
			'This web information system is to facilitate the management of surveys that have been filled in by applicants who go to the investment office, who previously used the Google form to fill out surveys. In this information system there are filters to handle surveys in the form of date ranges, checkboxes for answers from applicants, etc. and also has an export feature for daily or weekly reports.',
		screenshots: [
			{ image: '/media/pr-image/formsurvei.png', title: 'Form Survey' },
			{ image: '/media/pr-image/loginsurvei.png', title: 'Login Page' },
			{ image: '/media/pr-image/dashsurvei.png', title: 'Dashboard Page' },
			{ image: '/media/pr-image/fitursurvei.png', title: 'User Management' },
			{ image: '/media/pr-image/fitur2survei.png', title: 'Summary Count Survey Page' },
			{ image: '/media/pr-image/fitur3survei.png', title: 'Report Filter Page' }
		],
		links: { github: 'https://github.com/JunedSetiawan/si-survei' }
	},
	{
		title: 'Blog Post Web Splade',
		summary:
			'A single-page news and blog platform with search, categories, likes, comments, post reports, and role-based access.',
		image: '/media/blog-splade/homepage.png',
		category: 'Content Management',
		tech: ['Laravel', 'Splade', 'MySQL', 'Tailwind CSS'],
		status: 'Completed',
		description:
			'A SPA website to publish news posts or blogs with various features by slicing designs from several website references. The features are search post filters, post category filters, post likes and comments, post reports. All features work well with good RBAC.',
		screenshots: [
			{ image: '/media/blog-splade/homepage.png', title: 'Home Page' },
			{ image: '/media/blog-splade/postpage.png', title: 'Post Page' },
			{ image: '/media/blog-splade/categorypage.png', title: 'Category Page' },
			{ image: '/media/blog-splade/personalpage.png', title: 'Personal Page' },
			{ image: '/media/blog-splade/savedpost.png', title: 'Saved Post Page' },
			{ image: '/media/blog-splade/showpage1.png', title: 'Show Page 1' },
			{ image: '/media/blog-splade/showpage2.png', title: 'Show Page 2' },
			{ image: '/media/blog-splade/dashboardposts.png', title: 'Dashboard Posts' },
			{ image: '/media/blog-splade/dashboarduser.png', title: 'Dashboard User' },
			{ image: '/media/blog-splade/dashboardreport.png', title: 'Dashboard Report' },
			{ image: '/media/blog-splade/dashboardaccept.png', title: 'Accept takedown post' }
		],
		links: { github: 'https://github.com/JunedSetiawan/blog-splade' }
	},
	{
		title: 'Inventory Management System',
		summary:
			'Stock, purchase, and sales management for four roles, with a report dashboard, automatic stock updates, and a guard against selling more than is in stock.',
		image: '/media/inventori-app/dashboard.webp',
		category: 'Business Application',
		tech: ['Laravel', 'Splade', 'DaisyUI', 'MySQL', 'RBAC'],
		status: 'Completed',
		description:
			'A web app to manage inventory items, purchases, and sales, with four roles: super admin, manager, sales, and purchase. A sale or purchase can hold many items at once, gets its number automatically, and moves the stock up or down, also when it is edited or deleted. Every transaction is saved in a single database transaction, so a sale that asks for more than the stock is refused with a clear message and nothing is half saved, and a purchase whose items were already sold cannot be removed. Sales and purchase staff can only edit their own records, the manager can see everything without changing it, and the super admin manages items and user accounts. The dashboard adapts to each role: revenue and spending for the last 30 days compared with the 30 days before, a daily sales and purchase chart, best-selling items, the lowest stock, and the latest transactions, while staff only see figures for their own transactions. Lists can be searched and exported to Excel, CSV, or PDF, and the interface has a dark mode. Feature tests cover the access rules and the stock logic.',
		screenshots: [
			{ image: '/media/inventori-app/login.webp', title: 'Login Page' },
			{ image: '/media/inventori-app/dashboard.webp', title: 'Report Dashboard' },
			{
				image: '/media/inventori-app/dashboard-reports.webp',
				title: 'Best Sellers and Recent Transactions'
			},
			{ image: '/media/inventori-app/dashboard-dark.webp', title: 'Dashboard Dark Mode' },
			{ image: '/media/inventori-app/inventory.webp', title: 'Inventory List' },
			{ image: '/media/inventori-app/inventory-create.webp', title: 'Add Item Form' },
			{ image: '/media/inventori-app/inventory-created.webp', title: 'Item Added' },
			{ image: '/media/inventori-app/inventory-edit.webp', title: 'Edit Item' },
			{
				image: '/media/inventori-app/inventory-delete-refused.webp',
				title: 'Delete Refused for Items in Use'
			},
			{ image: '/media/inventori-app/users.webp', title: 'User Management' },
			{ image: '/media/inventori-app/users-export.webp', title: 'Export to Excel, CSV, or PDF' },
			{ image: '/media/inventori-app/user-create-email-taken.webp', title: 'Add User Validation' },
			{ image: '/media/inventori-app/user-edit.webp', title: 'Edit User' },
			{ image: '/media/inventori-app/sales.webp', title: 'Sales List (Sales Role)' },
			{ image: '/media/inventori-app/sale-detail.webp', title: 'Sale Detail' },
			{ image: '/media/inventori-app/sale-create.webp', title: 'Record a Sale' },
			{ image: '/media/inventori-app/sale-stock-error.webp', title: 'Not Enough Stock' },
			{ image: '/media/inventori-app/sale-created.webp', title: 'Sale Saved' },
			{ image: '/media/inventori-app/sale-edit.webp', title: 'Edit Sale' },
			{ image: '/media/inventori-app/delete-confirm.webp', title: 'Delete Confirmation' },
			{ image: '/media/inventori-app/sale-history.webp', title: 'My Sales History' },
			{ image: '/media/inventori-app/manager-sales.webp', title: 'Manager Read-only View' },
			{ image: '/media/inventori-app/purchases.webp', title: 'Purchase List' },
			{ image: '/media/inventori-app/purchase-detail.webp', title: 'Purchase Detail' },
			{ image: '/media/inventori-app/purchase-create.webp', title: 'Record a Purchase' },
			{ image: '/media/inventori-app/purchase-created.webp', title: 'Purchase Saved' },
			{ image: '/media/inventori-app/purchase-history.webp', title: 'My Purchase History' },
			{ image: '/media/inventori-app/dark-mode.webp', title: 'Dark Mode' }
		],
		links: { github: 'https://github.com/JunedSetiawan/inventori-app' }
	},
	{
		title: 'Abacanto Holding',
		summary:
			'Company profile with a custom CMS. I built every front-end page and the CMS form controls.',
		image: '/media/freelance/abacanto.png',
		category: 'Corporate Website',
		tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'CMS'],
		status: 'Live',
		description:
			'Freelance project developing a complete company profile website with custom CMS. I was responsible for front-end development, creating all pages and form controls for the CMS. Also provided bug fixes and improvements to the CMS dashboard created by my colleague.',
		links: { demo: 'https://abacantoholding.com/' }
	},
	{
		title: 'Gallimard Advisory',
		summary: 'Company profile with an integrated CMS. I handled the complete responsive front end.',
		image: '/media/freelance/gallimard.png',
		category: 'Corporate Website',
		tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'CMS'],
		status: 'Live',
		description:
			'Another freelance company profile project with integrated CMS solution. Handled complete front-end development including responsive design, form controls, and user interface for content management. Collaborated with backend developer to ensure seamless CMS functionality.',
		links: { demo: 'https://gallimardadvisory.com/' }
	}
];

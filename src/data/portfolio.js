// Reviewed against local project documentation on 2 October 2026.
export const portfolioProjects = [
  ['medivault', 'MediVault', 'Healthcare', 'Web & mobile', 'Medical report storage, family profiles and structured lab workflows.', ['Report uploads', 'Lab dashboard', 'Family health timeline']],
  ['hospital', 'Shree Ayurved Hospital Dashboard', 'Healthcare', 'Web application', 'Hospital operations with appointments, patient journeys and diet planning.', ['Appointments', 'Patient journeys', 'Diet plans']],
  ['mfw', 'My Fitness World', 'Fitness', 'Web & mobile', 'A fitness ecosystem bringing member tools, courses and administration together.', ['Nutrition tracking', 'Course access', 'Admin dashboard']],
  ['gymflow', 'GymFlow', 'Fitness', 'MVP / demo', 'Gym management with member workouts, memberships and class schedules.', ['Workout plans', 'Memberships', 'Class schedules']],
  ['travelflow', 'TravelFlow CRM', 'Business', 'Web application', 'Travel agency workflows from enquiries and follow-ups to quotations and bookings.', ['Customer history', 'Itineraries & quotations', 'Booking pipeline']],
  ['hireflow', 'HireFlow HR', 'Business', 'Web application', 'Recruitment and people operations with organization roles and access controls.', ['Recruitment', 'Attendance & leave', 'Organization roles']],
  ['cflos', 'CFL OS', 'Business', 'Web application', 'An operating system for workshops, coaching, training and event businesses.', ['Workshop scheduling', 'Client CRM', 'Registration workflows']],
  ['inventory', 'Inventory & Billing', 'Commerce', 'Web application', 'Stock and billing software for everyday retail operations.', ['Stock management', 'Purchase orders', 'Barcode scanning']],
  ['fitsupplement', 'FitSupplement Store', 'Commerce', 'Web application', 'A supplement storefront with catalog, orders and inventory administration.', ['Product discovery', 'Cart & checkout', 'Order management']],
  ['auction', 'Cricket Auction Pro', 'Sports', 'Web application', 'A cricket auction experience for organizers, auctioneers and team owners.', ['Player registration', 'Team bidding', 'Stage display']],
  ['bookmyground', 'BookMyGround', 'Sports', 'Web & mobile project', 'Ground discovery and slot booking with player, owner and admin experiences.', ['Ground search', 'Slot booking', 'Owner dashboard']],
  ['examhub', 'ExamHub', 'Education', 'Web application', 'Online exams with student attempts, results and administrator tools.', ['Timed exams', 'Student results', 'Certificates']],
  ['omniwebinar', 'OmniWebinar Pro', 'Education', 'Web application', 'Webinar tools for presenters and attendees with slides and audience interaction.', ['Host studio', 'Slide presentation', 'Audience Q&A']],
  ['callflow', 'CallFlow', 'Business', 'Android MVP', 'A sales calling app with an offline lead queue, call history and follow-ups.', ['Calling queue', 'Call dispositions', 'Offline persistence']],
  ['anylink', 'AnyLink', 'Automation', 'Web application', 'A link management application with a dedicated dashboard.', ['Link management', 'Dashboard', 'Responsive interface']],
  ['whatsapp', 'WhatsApp Business Dashboard', 'Automation', 'MVP / demo', 'A SaaS dashboard prototype for contacts, campaigns, flows and agency operations.', ['Campaign workspace', 'Contact management', 'Flow interface']],
  ['replyflow', 'ReplyFlow Dashboard', 'Automation', 'In development', 'A messaging dashboard project for business communication workflows.', ['Messaging workspace', 'Dashboard interface']],
  ['tradepilot', 'TradePilot India', 'Business', 'Early development', 'A paper trading platform scaffold with planned strategy and risk modules.', ['Paper mode foundation', 'Backend scaffold', 'Risk architecture']],
  ['video', 'Social Video Editor', 'Creative tools', 'Skill pack', 'A modular video editing workflow from analysis and cuts through captions and export.', ['Audio cleanup', 'Caption workflow', 'Export checks']],
  ['instagram', 'Instagram Research & Carousels', 'Creative tools', 'Research workflow', 'Research and content assets for AI topics, carousels and social posts.', ['AI topic research', 'Carousel assets', 'Social content']],
  ['optimizer', 'Server Performance Optimizer', 'Research tools', 'Skill pack', 'Reusable helpers for stack detection, performance budgets and metric comparisons.', ['Stack detection', 'Budget checks', 'Metric comparison']],
  ['aiintelligence', 'Global AI Intelligence', 'Research tools', 'Skill pack', 'A research workflow for AI topics, model comparisons and source evaluation.', ['Topic scoring', 'Benchmark normalization', 'Knowledge indexing']],
  ['healthintelligence', 'Global Health Intelligence', 'Research tools', 'Research workflow', 'A structured health research workflow with a reusable report template.', ['Research workflow', 'Report template']],
].map(([id, name, category, stage, description, features]) => ({ id, name, category, stage, description, features }));

export const openSourceWork = [
  { name: 'Waply / OpenWA', description: 'WhatsApp gateway customization and dashboard work based on OpenWA.', credit: 'Based on the OpenWA open-source project.' },
  { name: 'InstaPy', description: 'Instagram automation tooling explored in the project workspace.', credit: 'Original project by Tim Grossmann and contributors.' },
  { name: 'Meetily & DeepSeek Harness', description: 'Open-source meeting and AI agent tools explored in the workspace.', credit: 'Original projects belong to their respective maintainers.' },
];

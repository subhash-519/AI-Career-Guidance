import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { User, Briefcase, BookOpen, TrendingUp, Menu, X, Moon, Sun } from 'lucide-react';

const CareerGuidancePlatform = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentStep, setCurrentStep] = useState('profile');
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    education: '',
    interests: [],
    currentSkills: []
  });
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [errors, setErrors] = useState({});

  const careerData = {
    'Data Scientist': {
      description: 'Analyze complex data to help companies make better decisions using statistical methods and machine learning.',
      requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Data Visualization'],
      salary: '$95,000 - $150,000',
      growth: 'High (36% by 2031)',
      courses: [
        { title: 'Python for Data Science', platform: 'Coursera', link: 'https://www.coursera.org/learn/python-data-analysis' },
        { title: 'Machine Learning Specialization', platform: 'Coursera', link: 'https://www.coursera.org/specializations/machine-learning' },
        { title: 'Statistics Fundamentals', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=statistics+fundamentals' }
      ]
    },
    'Full Stack Developer': {
      description: 'Build complete web applications handling both frontend user interfaces and backend server logic.',
      requiredSkills: ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'Database Management'],
      salary: '$75,000 - $130,000',
      growth: 'High (30% by 2031)',
      courses: [
        { title: 'Full Stack Open', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=full+stack+web+development' },
        { title: 'React Complete Guide', platform: 'Coursera', link: 'https://www.coursera.org/learn/react-basics' },
        { title: 'Node.js Development', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=nodejs+tutorial' }
      ]
    },
    'UX/UI Designer': {
      description: 'Create intuitive and beautiful user experiences for digital products and applications.',
      requiredSkills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      salary: '$70,000 - $120,000',
      growth: 'Medium (23% by 2031)',
      courses: [
        { title: 'UX Design Fundamentals', platform: 'Coursera', link: 'https://www.coursera.org/learn/user-experience-design' },
        { title: 'Figma UI Design', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=figma+ui+design+tutorial' },
        { title: 'Design Thinking', platform: 'Coursera', link: 'https://www.coursera.org/learn/design-thinking' }
      ]
    },
    'Digital Marketing Specialist': {
      description: 'Develop and execute online marketing strategies to promote products and build brand awareness.',
      requiredSkills: ['SEO', 'Content Marketing', 'Social Media', 'Analytics', 'Email Marketing'],
      salary: '$50,000 - $95,000',
      growth: 'High (32% by 2031)',
      courses: [
        { title: 'Digital Marketing Specialization', platform: 'Coursera', link: 'https://www.coursera.org/specializations/digital-marketing' },
        { title: 'SEO Fundamentals', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=seo+tutorial' },
        { title: 'Google Analytics', platform: 'Coursera', link: 'https://www.coursera.org/learn/google-analytics' }
      ]
    },
    'Cloud Engineer': {
      description: 'Design and manage cloud infrastructure and services for scalable applications.',
      requiredSkills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'DevOps'],
      salary: '$90,000 - $145,000',
      growth: 'Very High (40% by 2031)',
      courses: [
        { title: 'AWS Certified Solutions Architect', platform: 'Coursera', link: 'https://www.coursera.org/learn/aws-certified-solutions-architect' },
        { title: 'Docker & Kubernetes', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=docker+kubernetes+tutorial' },
        { title: 'DevOps Fundamentals', platform: 'Coursera', link: 'https://www.coursera.org/learn/devops-basics' }
      ]
    },
    'Cybersecurity Analyst': {
      description: 'Protect organizations from cyber threats by monitoring security systems and responding to incidents.',
      requiredSkills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Incident Response', 'Security Tools'],
      salary: '$80,000 - $135,000',
      growth: 'Very High (35% by 2031)',
      courses: [
        { title: 'Cybersecurity Specialization', platform: 'Coursera', link: 'https://www.coursera.org/specializations/cyber-security' },
        { title: 'Ethical Hacking', platform: 'YouTube', link: 'https://www.youtube.com/results?search_query=ethical+hacking+tutorial' },
        { title: 'Network Security', platform: 'Coursera', link: 'https://www.coursera.org/learn/network-security' }
      ]
    }
  };

  const availableSkills = [
    'Python', 'JavaScript', 'React', 'Node.js', 'Machine Learning', 'SQL', 'AWS', 'Azure',
    'Data Visualization', 'Statistics', 'HTML/CSS', 'Figma', 'User Research', 'SEO',
    'Content Marketing', 'Docker', 'Kubernetes', 'Network Security', 'Ethical Hacking'
  ];

  const availableInterests = [
    'Technology', 'Data Analysis', 'Design', 'Marketing', 'Security', 'Cloud Computing',
    'AI/ML', 'Web Development', 'Mobile Apps', 'Business Strategy'
  ];

  useEffect(() => {
    const saved = localStorage.getItem('careerProfile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (profile.name) {
      localStorage.setItem('careerProfile', JSON.stringify(profile));
    }
  }, [profile]);

  const validateProfile = () => {
    const newErrors = {};
    if (!profile.name.trim()) newErrors.name = 'Name is required';
    if (!profile.education.trim()) newErrors.education = 'Education is required';
    if (profile.interests.length === 0) newErrors.interests = 'Select at least one interest';
    if (profile.currentSkills.length === 0) newErrors.currentSkills = 'Select at least one skill';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitProfile = () => {
    if (validateProfile()) {
      setCurrentStep('analysis');
    }
  };

  const getTopCareers = () => {
    const careerScores = Object.entries(careerData).map(([career, data]) => {
      const skillMatch = data.requiredSkills.filter(skill =>
        profile.currentSkills.includes(skill)
      ).length;
      const skillGap = data.requiredSkills.length - skillMatch;
      const interestMatch = profile.interests.some(interest =>
        career.toLowerCase().includes(interest.toLowerCase()) ||
        data.description.toLowerCase().includes(interest.toLowerCase())
      );
      const score = (skillMatch * 10) + (interestMatch ? 15 : 0) - (skillGap * 2);
      return { career, score, skillMatch, skillGap, data };
    });
    return careerScores.sort((a, b) => b.score - a.score).slice(0, 3);
  };

  const getSkillGapData = (career) => {
    const required = careerData[career].requiredSkills;
    return required.map(skill => ({
      skill,
      status: profile.currentSkills.includes(skill) ? 'Have' : 'Need'
    }));
  };

  const getRadarData = () => {
    const categories = ['Technical Skills', 'Domain Knowledge', 'Soft Skills', 'Tools', 'Experience'];
    return categories.map(category => ({
      category,
      current: Math.floor(Math.random() * 40) + 30,
      required: Math.floor(Math.random() * 30) + 70
    }));
  };

  const toggleSkill = (skill) => {
    setProfile(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.includes(skill)
        ? prev.currentSkills.filter(s => s !== skill)
        : [...prev.currentSkills, skill]
    }));
  };

  const toggleInterest = (interest) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const topCareers = currentStep !== 'profile' ? getTopCareers() : [];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold">CareerTriumph</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <nav className="hidden md:flex space-x-4">
              <button
                onClick={() => setCurrentStep('profile')}
                className={`px-4 py-2 rounded-lg transition ${currentStep === 'profile' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
              >
                Profile
              </button>
              <button
                onClick={() => profile.name && setCurrentStep('analysis')}
                disabled={!profile.name}
                className={`px-4 py-2 rounded-lg transition ${currentStep === 'analysis' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} disabled:opacity-50`}
              >
                Analysis
              </button>
              <button
                onClick={() => profile.name && setCurrentStep('dashboard')}
                disabled={!profile.name}
                className={`px-4 py-2 rounded-lg transition ${currentStep === 'dashboard' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} disabled:opacity-50`}
              >
                Dashboard
              </button>
            </nav>
          </div>
        </div>
        {menuOpen && (
          <nav className="md:hidden px-4 pb-4 space-y-2">
            <button
              onClick={() => { setCurrentStep('profile'); setMenuOpen(false); }}
              className={`w-full px-4 py-2 rounded-lg transition text-left ${currentStep === 'profile' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            >
              Profile
            </button>
            <button
              onClick={() => { profile.name && setCurrentStep('analysis'); setMenuOpen(false); }}
              disabled={!profile.name}
              className={`w-full px-4 py-2 rounded-lg transition text-left ${currentStep === 'analysis' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} disabled:opacity-50`}
            >
              Analysis
            </button>
            <button
              onClick={() => { profile.name && setCurrentStep('dashboard'); setMenuOpen(false); }}
              disabled={!profile.name}
              className={`w-full px-4 py-2 rounded-lg transition text-left ${currentStep === 'dashboard' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} disabled:opacity-50`}
            >
              Dashboard
            </button>
          </nav>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Creation */}
        {currentStep === 'profile' && (
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 md:p-8`}>
            <div className="flex items-center space-x-3 mb-6">
              <User className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold">Create Your Profile</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 outline-none`}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Education Level *</label>
                <select
                  value={profile.education}
                  onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.education ? 'border-red-500' : darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 outline-none`}
                >
                  <option value="">Select your education</option>
                  <option value="High School">High School</option>
                  <option value="Bachelor's">Bachelor's Degree</option>
                  <option value="Master's">Master's Degree</option>
                  <option value="PhD">PhD</option>
                  <option value="Bootcamp">Bootcamp/Certificate</option>
                </select>
                {errors.education && <p className="text-red-500 text-sm mt-1">{errors.education}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Interests * (Select multiple)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {availableInterests.map(interest => (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`px-4 py-2 rounded-lg transition ${profile.interests.includes(interest)
                          ? 'bg-blue-600 text-white'
                          : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
                {errors.interests && <p className="text-red-500 text-sm mt-1">{errors.interests}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Current Skills * (Select multiple)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {availableSkills.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-4 py-2 rounded-lg transition ${profile.currentSkills.includes(skill)
                          ? 'bg-blue-600 text-white'
                          : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                {errors.currentSkills && <p className="text-red-500 text-sm mt-1">{errors.currentSkills}</p>}
              </div>

              <button
                onClick={handleSubmitProfile}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Analyze My Career Path
              </button>
            </div>
          </div>
        )}

        {/* Career Analysis */}
        {currentStep === 'analysis' && (
          <div className="space-y-6">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 md:p-8`}>
              <div className="flex items-center space-x-3 mb-6">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold">Top 3 Career Recommendations for {profile.name}</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {topCareers.map(({ career, skillMatch, skillGap, data }, idx) => (
                  <div
                    key={career}
                    onClick={() => setSelectedCareer(career)}
                    className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-6 cursor-pointer transition hover:shadow-xl ${selectedCareer === career ? 'ring-2 ring-blue-600' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-blue-600">#{idx + 1}</span>
                      <span className="text-sm bg-blue-600 text-white px-3 py-1 rounded-full">
                        {skillMatch}/{data.requiredSkills.length} skills
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{career}</h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
                      {data.description}
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Salary:</span>
                        <span className="font-semibold">{data.salary}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Growth:</span>
                        <span className="font-semibold text-green-600">{data.growth}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Skills Gap:</span>
                        <span className="font-semibold text-orange-600">{skillGap} skills</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {selectedCareer && (
              <>
                <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 md:p-8`}>
                  <h3 className="text-2xl font-bold mb-6">Skill Gap Analysis: {selectedCareer}</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={getSkillGapData(selectedCareer)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="skill" angle={-45} textAnchor="end" height={100} />
                      <YAxis hide />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey={(v) => v.status === 'Have' ? 1 : 0} name="Have" fill="#10b981" />
                      <Bar dataKey={(v) => v.status === 'Need' ? 1 : 0} name="Need to Learn" fill="#f59e0b" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 md:p-8`}>
                  <div className="flex items-center space-x-3 mb-6">
                    <BookOpen className="w-8 h-8 text-blue-600" />
                    <h3 className="text-2xl font-bold">Recommended Learning Path</h3>
                  </div>
                  <div className="space-y-4">
                    {careerData[selectedCareer].courses.map((course, idx) => (
                      <div key={idx} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 flex items-center justify-between`}>
                        <div>
                          <h4 className="font-semibold">{course.title}</h4>
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Platform: {course.platform}
                          </p>
                        </div>
                        <a
                          href={course.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Start Learning
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Dashboard */}
        {currentStep === 'dashboard' && (
          <div className="space-y-6">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 md:p-8`}>
              <h2 className="text-3xl font-bold mb-6">Your Career Dashboard</h2>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className={`${darkMode ? 'bg-blue-900' : 'bg-blue-100'} rounded-lg p-6`}>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{topCareers.length}</div>
                  <div className="text-sm">Career Matches</div>
                </div>
                <div className={`${darkMode ? 'bg-green-900' : 'bg-green-100'} rounded-lg p-6`}>
                  <div className="text-4xl font-bold text-green-600 mb-2">{profile.currentSkills.length}</div>
                  <div className="text-sm">Current Skills</div>
                </div>
                <div className={`${darkMode ? 'bg-orange-900' : 'bg-orange-100'} rounded-lg p-6`}>
                  <div className="text-4xl font-bold text-orange-600 mb-2">
                    {topCareers[0] ? topCareers[0].skillGap : 0}
                  </div>
                  <div className="text-sm">Skills to Learn (Top Match)</div>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">Skill Profile Analysis</h3>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={getRadarData()}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="category" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Your Level" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  <Radar name="Required Level" dataKey="required" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 md:p-8`}>
              <h3 className="text-2xl font-bold mb-6">Your Career Recommendations</h3>
              <div className="space-y-4">
                {topCareers.map(({ career, data }, idx) => (
                  <div key={career} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-lg font-bold text-blue-600">#{idx + 1}</span>
                          <h4 className="text-lg font-bold">{career}</h4>
                        </div>
                        <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-2`}>
                          {data.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {data.requiredSkills.map(skill => (
                            <span
                              key={skill}
                              className={`text-xs px-2 py-1 rounded ${profile.currentSkills.includes(skill)
                                  ? 'bg-green-600 text-white'
                                  : 'bg-orange-600 text-white'
                                }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => { setSelectedCareer(career); setCurrentStep('analysis'); }}
                        className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition whitespace-nowrap"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className={`${darkMode ? 'bg-gray-800' : 'bg-white'} mt-12 py-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>© 2025 CareerTriumph. Empowering your career journey with AI-driven insights.</p>
        </div>
      </footer>
    </div>
  );
};

export default CareerGuidancePlatform;
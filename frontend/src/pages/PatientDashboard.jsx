import "./PatientDashboard.css";
function patientDashboard (){
    return(
     <div className="patient-dashboard">

        <aside className="dashboard-sidebarS">
         <div className="dashboard-logo">
            <div className="dashboard-logo-icon">
                ✚
            </div>

             <h2>Better<span>Med</span></h2>
         </div>

         <nav className="sidebar-navigation">
            <p className="navigation-heading"> MAIN MENU </p>
            <a href="#dashboard" className="navigetion-link active">
                <span>▦</span>
                <span>Dashboard</span>
            </a>

            <a href="#appointments" className="navigation-link">
            <span>▣</span>
            <span>Appointments</span>
            </a>

            <a href="#calendar" className="navigation-link">
            <span>▦</span>
            <span>Calendar</span>
            </a>

            <a href="#notifications" className="navigation-link">
            <span>♧</span>
            <span>Notifications</span>
            </a>
            <p className="navigation-heading">PATIENT SERVICES</p>

            <a href="#pharmacy" className="navigation-link">
            <span>✚</span>
            <span>Pharmacy Store</span>
            </a>

            <a href="#profile" className="navigation-link">
            <span>♙</span>
            <span>My Profile</span>
            </a>

            <a href="#information" className="navigation-link">
            <span>ⓘ</span>
            <span>My Information</span>
            </a>

         </nav>
         <div className="sidebar-footer">
            <p>BetterMed Healthcare</p>
            <small>Your Health,Our Priority</small>
         </div>
        
        </aside>

        <main className="dashboard-main">
            <h1>Patient Dashboard</h1>
            <p>Welcome to your BetterMed patient Portal.
            </p>

        </main>

     </div>


    );
}
export default patientDashboard;
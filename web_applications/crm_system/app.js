// CRM Application
class OilfieldCRM {
    constructor() {
        this.companies = [];
        this.activities = [];
        this.loadData();
        this.initializeApp();
    }

    loadData() {
        // Load companies from CSV data
        this.companies = [
            {id: 1, name: "Harbour Energy", country: "UK/Norway", score: 91, status: "Not Contacted"},
            {id: 2, name: "C3.ai", country: "USA", score: 90, status: "Not Contacted"},
            {id: 3, name: "GOES GmbH", country: "Germany", score: 89, status: "Not Contacted"}
            // Additional companies would be loaded here
        ];
    }

    initializeApp() {
        this.setupNavigation();
        this.updateDashboard();
        console.log('CRM System initialized with', this.companies.length, 'companies');
    }

    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.dataset.tab;

                // Update nav buttons
                navButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update tab content
                tabContents.forEach(tab => tab.classList.remove('active'));
                document.getElementById(tabName).classList.add('active');
            });
        });
    }

    updateDashboard() {
        const contacted = this.companies.filter(c => c.status !== 'Not Contacted').length;
        const responded = this.companies.filter(c => c.status.includes('Response')).length;
        const represented = this.companies.filter(c => c.status.includes('REPRESENTED')).length;

        document.getElementById('contacted').textContent = contacted;
        document.getElementById('responded').textContent = responded;
        document.getElementById('represented').textContent = represented;
        document.getElementById('progress').textContent = `${responded}/35`;
    }
}

// Initialize CRM when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.crm = new OilfieldCRM();
});
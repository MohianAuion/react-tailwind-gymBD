import React from 'react';

const Accordion = () => {
    return (
        <div className='mt-10 mx-12 mb-10'>

           <details className="collapse bg-base-100 border border-base-300 mb-3 " name="my-accordion-det-1" open>
  <summary className="collapse-title font-semibold text-xl hover:bg-black hover:text-white">How do I create an account?</summary>
  <div className="collapse-content text-base pt-5">Click the "Sign Up" button in the top right corner and follow the registration process.</div>
</details>
<details className="collapse bg-base-100 border border-base-300 mb-3" name="my-accordion-det-1">
  <summary className="collapse-title font-semibold text-xl hover:bg-black hover:text-white">I forgot my password. What should I do?</summary>
  <div className="collapse-content text-base pt-5">Click on "Forgot Password" on the login page and follow the instructions sent to your email.</div>
</details>
<details className="collapse bg-base-100 border border-base-300 mb-3" name="my-accordion-det-1">
  <summary className="collapse-title font-semibold text-xl hover:bg-black hover:text-white">How do I update my profile information?</summary>
  <div className="collapse-content text-base pt-5">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
</details> 
        </div>
    );
};

export default Accordion;
import { useState } from 'react';
import styles from './ContactUs.module.css'

const MIN_CHAR_LENGTH = 20;
const ContactUs = ()=>{

    const [submittedValues, setSubmittedValues] = useState(null);
    const [messageText, setMessagetext] = useState('');

    const handleSubmit = (eventObj)=>{
        eventObj.preventDefault();
        const data = new FormData(eventObj.target);
        const formData = Object.fromEntries(data.entries());
       
        if(formData.email ==="" || formData.message ===""){
            alert("the mail and the message must not be blank");
            return; //return ici pour éviter de continuer l'execution de la fonction au point d'aller au setSub....
        }
        if(messageText.length < MIN_CHAR_LENGTH){
            alert(`the message needs to be more than ${MIN_CHAR_LENGTH} characters long`);
            return;
        }
         setSubmittedValues(formData);
         setMessagetext('');
        
    }
    return submittedValues? (
        <>
            <h1>Thanks Mr/Mrs {submittedValues.email} for submitting the form</h1>
        </>
    ):(
         <>
            <h1>Contact Us</h1>
            <form onSubmit={handleSubmit}>
                <section>
                    <label htmlFor="email">Email</label><br />
                    <input className={styles.email} type="email" id="email" name="email" placeholder="test@test.com"/>
                </section>
                <section>
                    <label htmlFor="message">Message</label><br />
                    <textarea id="message" name="message" className={styles.message} placeholder="What's on you mind" 
                    onChange={(e)=>setMessagetext(e.target.value)}
                    value={messageText}
                    ></textarea>
                    {messageText.length - MIN_CHAR_LENGTH}
                </section>
                <button type='submit' >Submit</button>
            </form>
         </>
    );
}



export default ContactUs;
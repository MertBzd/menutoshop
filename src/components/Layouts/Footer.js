/* eslint-disable react/no-unescaped-entities */
/* eslint-disable max-len */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
// eslint-disable-next-line no-unused-vars
import {
  LogoJotformLogomarkColor, IconLocationPinFilled, IconFacebookCircleFilled, IconTwitter
} from '@jotforminc/svg-icons';
import { Dropdown, DropdownOption } from '@jotforminc/magnet';
import googleplay from '../../assets/images/googleplay.png';
import appstore from '../../assets/images/appstore.png';
import appexchange from '../../assets/images/appexchange.png';
import Accordion from '../UI/LandingPage/FooterAccordion';

const Footer = () => {
  const Examples = [
    {
      title: 'Examples',
      content: (
        <div>
          <Accordion
            items={[
              {
                title: 'Popular Forms',
                content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/form-templates/category/application-form' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Application Forms</a>
    <a href='https://www.jotform.com/form-templates/category/registration' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Registration Forms</a>
    <a href='https://www.jotform.com/form-templates/category/contact-form' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Contact Forms</a>
    <a href='https://www.jotform.com/form-templates/category/feedback' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Feedback Forms</a>
    <a href='https://www.jotform.com/form-templates/category/order-form' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Order Forms</a>
    <a href='https://www.jotform.com/form-templates/category/evaluation-forms' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Evaluation Forms</a>
    <a href='https://www.jotform.com/form-templates/category/reservation' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Reservation Forms</a>
    <a href='https://www.jotform.com/build/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Booking Forms</a>
    <a href='https://www.jotform.com/build/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Request Forms</a>
  </div>,
                level: 'parentchild'
              },
              {
                title: 'Popular Uses',
                content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/government/' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Government</a>
    <a href='https://www.jotform.com/hipaa/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Healthcare</a>
    <a href='https://www.jotform.com/summer-camp/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Summer Camps</a>
    <a href='https://www.jotform.com/food-ordering-system/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Restaurants and Groceries</a>
    <a href='https://www.jotform.com/online-church/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Churches</a>
    <a href='https://www.jotform.com/animal-shelter/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Animal Shelters</a>
    <a href='https://www.jotform.com/photography/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Photography</a>
    <a href='https://www.jotform.com/education/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Education Professionals</a>
    <a href='https://www.jotform.com/beastmetals/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Small Businesses</a>
    <a href='https://www.jotform.com/nonprofit/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Nonprofit Organizations</a>
    <a href='https://www.jotform.com/agency/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Creative Agencies</a>
    <a href='https://www.jotform.com/testimonials/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>User Stories</a>
  </div>,
                level: 'parentchild'
              },
              {
                title: 'Business Guides',
                content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/how-to-create-a-survey/' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>How to Create a Survey</a>
    <a href='https://www.jotform.com/data-collection-methods/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Data Collection Methods</a>
    <a href='https://www.jotform.com/form-design/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Form Design</a>
    <a href='https://www.jotform.com/accept-payments-online/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Accepting payments online</a>
    <a href='https://www.jotform.com/how-to-create-an-app-without-coding/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Creating an app without coding</a>
    <a href='https://www.jotform.com/what-is-a-qr-code/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>What Is a QR Code?</a>
    <a href='https://www.jotform.com/how-to-make-a-website/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>How to Make a Website</a>
    <a href='https://www.jotform.com/how-to-sell-online/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>How to Sell Online</a>
    <a href='https://www.jotform.com/what-is-performance-appraisal/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Performance Appraisal Guide</a>
    <a href='https://www.jotform.com/work-from-home-guide/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Working From Home</a>
    <a href='https://www.jotform.com/blog/guides/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>All Business Guides</a>
  </div>,
                level: 'parentchild'
              }
            ]}
          />
        </div>
      ),
      level: 'parentparent'
    }
  ];
  const Products = [
    {
      title: 'Products',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/build/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=Form_Builder' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Form Builder</a>
    <a href='https://www.jotform.com/products/apps/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_Apps' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Apps</a>
    <a href='https://www.jotform.com/ai/agents/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_AI_Agents' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>AI Agents</a>
    <a href='https://www.jotform.com/products/store-builder/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=Jotform_Store_Builder' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Store Builder</a>
    <a href='https://www.jotform.com/products/tables/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_Tables' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Tables</a>
    <a href='https://www.jotform.com/features/inbox/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_Inbox' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Inbox 2.0g</a>
    <a href='https://www.jotform.com/products/mobile-forms/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_Mobile_Forms' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Mobile Forms</a>
    <a href='https://www.jotform.com/products/workflows/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_Workflows' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Workflows</a>
    <a href='https://www.jotform.com/products/report-builder/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=Report_Builder' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Report Builder</a>
    <a href='https://www.jotform.com/products/smart-pdf-forms/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=Smart_PDF_Forms' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Smart PDF Forms</a>
    <a href='https://www.jotform.com/products/pdf-editor/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=JotForm_PDF_Editor' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>PDF Editor</a>
    <a href='https://www.jotform.com/products/sign/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=Jotform_Sign' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Sign</a>
  </div>,
      level: 'parentparent'
    }
  ];
  const Features = [
    {
      title: 'Features',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/teams/?jtm_medium=jotform_footer&jtm_source=jotform.com&jtm_content=Jotform_Teams' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Teams</a>
    <a href='https://www.jotform.com/help/57-smart-forms-conditional-logic-for-online-forms/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Conditional Logic</a>
    <a href='https://www.jotform.com/features/conversational-forms/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Conversational Forms</a>
    <a href='https://www.jotform.com/features/assign-forms/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Assign Forms</a>
    <a href='https://www.jotform.com/features/translate-forms/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Translate Forms</a>
    <a href='https://www.jotform.com/features/white-label/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>White Labeling</a>
    <a href='https://www.jotform.com/features/enable-disable-form/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Enable-Disable Form</a>
    <a href='https://www.jotform.com/features/multiple-users/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Multiple Users</a>
  </div>,
      level: 'parentparent'
    }
  ];
  const Alternatives = [
    {
      title: 'Alternatives',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/google-forms-alternative/' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Google Forms Alternative</a>
    <a href='https://www.jotform.com/microsoft-forms-alternative/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Microsoft Forms Alternative</a>
    <a href='https://www.jotform.com/typeform-alternative/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Typeform Alternative</a>
    <a href='https://www.jotform.com/formstack-alternative/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Formstack Alternative</a>
    <a href='https://www.jotform.com/blog/best-surveymonkey-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>SurveyMonkey Alternatives</a>
    <a href='https://www.jotform.com/blog/best-wufoo-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Wufoo Alternatives</a>
    <a href='https://www.jotform.com/123formbuilder-alternative/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>123FormBuilder Alternative</a>
    <a href='https://www.jotform.com/blog/wpforms-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>WPForms Alternatives</a>
    <a href='https://www.jotform.com/blog/paperform-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Paperform Alternatives</a>
    <a href='https://www.jotform.com/products/sign/adobe-sign-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Adobe Sign Alternatives</a>
    <a href='https://www.jotform.com/products/sign/pandadoc-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>PandaDoc Alternatives</a>
    <a href='https://www.jotform.com/products/sign/docusign-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Docusign Alternatives</a>
    <a href='https://www.jotform.com/blog/jotform-alternatives/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Alternatives</a>
  </div>,
      level: 'parentparent'
    }
  ];
  const Templates = [
    {
      title: 'Templates',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/form-templates/' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Form Templates</a>
    <a href='https://www.jotform.com/agent-templates/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Agent Templates</a>
    <a href='https://www.jotform.com/app-templates/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>App Templates</a>
    <a href='https://www.jotform.com/workflow-templates/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Workflow Templates</a>
    <a href='https://www.jotform.com/table-templates/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Table Templates</a>
    <a href='https://www.jotform.com/pdf-templates/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>PDF Templates</a>
    <a href='https://www.jotform.com/pdf-templates/e-sign/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Sign Templates</a>
  </div>,
      level: 'parentparent'
    }
  ];
  const Integrations = [
    {
      title: 'Integrations',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/integrations/category/payment-processing' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Payment Integrations</a>
    <a href='https://www.jotform.com/integrations/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>All Integrations</a>
    <a href='' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform for Canva</a>
  </div>,
      level: 'parentparent'
    }
  ];
  const Help = [
    {
      title: 'Help',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/faq/' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>FAQ</a>
    <a href='https://www.jotform.com/answers/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Forum</a>
    <a href='https://www.jotform.com/developers/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>API and Developers</a>
    <a href='https://status.jotform.com/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Status</a>
    <a href='https://www.jotform.com/books/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Books</a>
  </div>,
      level: 'parentparent'
    }
  ];
  const Partnerships = [
    {
      title: 'Partnerships',
      content:
  <div className='flex flex-col gap-5'>
    <a href='https://www.jotform.com/partnership/agency/' className='pt-2.5 tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Agency Program</a>
    <a href='https://www.jotform.com/partnership/reseller/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Reseller Program</a>
    <a href='https://www.jotform.com/partnership/affiliate/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Affiliate Program</a>
    <a href='https://www.jotform.com/partnership/solutions/find-a-partner/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Find a Partner</a>
  </div>,
      level: 'parentparent'
    }
  ];

  return (
    <div className='w-full flex flex-col justify-center items-center'>
      <div className='max-width grid cols-2 px-4 mx-1 w-full gap-2 md:cols-5 md:mx-8 md:my-10 md:gap'>
        <div className='flex flex-col gap-5 pb-12 py-2'>
          <h4 className='font-circular color-navy-700 text-lg font-medium line-height-xl tracking-sm items-stretch'>Jotform</h4>
          <a href='https://www.jotform.com/build/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Create a Form</a>
          <a href='https://www.jotform.com/myforms/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>My Forms</a>
          <a href='https://www.jotform.com/pricing/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Pricing</a>
          <a href='https://www.jotform.com/enterprise/?jtm_medium=referral&jtm_source=jotform.com&jtm_content=JotForm_Enterprise&jtm_campaign=enterprise_common_footer' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Enterprise</a>
          <Accordion items={Examples} />
          <Accordion items={Products} />
          <Accordion items={Features} />
          <a href='https://www.jotform.com/tools/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Tools</a>
          <Accordion items={Alternatives} />
        </div>
        <div className='flex flex-col gap-5 pb-12 py-2'>
          <h4 className='font-circular color-navy-700 text-lg font-medium line-height-xl tracking-sm items-stretch'>Marketplace</h4>
          <Accordion items={Templates} />
          <a href='https://www.jotform.com/theme-store/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Form Themes</a>
          <a href='https://www.jotform.com/widgets/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Form Widgets</a>
          <Accordion items={Integrations} />
        </div>
        <div className='flex flex-col gap-5 pb-12 py-2'>
          <h4 className='font-circular color-navy-700 text-lg font-medium line-height-xl tracking-sm items-stretch'>Support</h4>
          <a href='https://www.jotform.com/contact/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Contact Us</a>
          <a href='https://www.jotform.com/help/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>User Guide</a>
          <Accordion items={Help} />
          <a href='https://www.jotform.com/academy/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Jotform Academy</a>
          <a href='https://www.jotform.com/webinars/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Webinars</a>
          <a href='https://www.jotform.com/enterprise/professional-services/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Professional Services</a>
          <a href='https://www.jotform.com/report-abuse/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Report Abuse</a>
          <a href='https://www.jotform.com/copyright/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Report Copyright Issue</a>
        </div>
        <div className='flex flex-col gap-5 pb-12 py-2'>
          <h4 className='font-circular color-navy-70,0 text-lg font-medium line-height-xl tracking-sm items-stretch'>Company</h4>
          <a href='https://www.jotform.com/about/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>About Us</a>
          <a href='https://www.jotform.com/tr/about/ankara/#open-positions' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Careers</a>
          <a href='https://www.jotform.com/resources/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Media Kit</a>
          <a href='https://www.jotform.com/resources/in-the-news/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>In the News</a>
          <a href='https://www.jotform.com/newsletters/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Newsletter</a>
          <Accordion items={Partnerships} />
          <a href='https://www.jotform.com/blog/' className='tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 md:text-lg'>Blog</a>
        </div>
        <div className='hidden md:flex flex-col gap-5'>
          <h4 className='font-circular color-navy-700 text-lg font-medium line-height-xl tracking-sm items-stretch'>Apps</h4>
          <img src={googleplay} className='w-44 h-16 object-contain' />
          <img src={appstore} className='w-44 h-16 object-contain' />
          <img src={appexchange} className='w-44 h-16 object-contain' />
        </div>
      </div>
      <div className='flex flex-col gap-5 mt-2 justify-center duration-150 ease-in items-center duration-150 ease-in sm:flex-row md:hidden'>
        <h4 className='font-circular color-navy-700 text-lg font-medium line-height-xl tracking-sm items-stretch'>Apps</h4>
        <img src={googleplay} className='w-44 h-16 object-contain' />
        <img src={appstore} className='w-44 h-16 object-contain' />
        <img src={appexchange} className='w-44 h-16 object-contain' />
      </div>

      <div className='flex flex-col w-full bg-navy-25 justify-center items-center mt-10 md:flex-row sm:gap-3 md:flex md:justify-between md:items-center md:py-8 md:px-10 md:w-full lg:gap-0'>
        <div className='flex flex-col items-center justify-center md:flex-row md:items-center'>
          <LogoJotformLogomarkColor className='w-12 h-14 my-4 md:my-0' />
          <div className='flex flex-col gap-2 md:ml-6'>
            <div className='flex flex-col items-center gap-2 md:flex-row md:gap-7 md:items-center'>
              <p className='text-md font-circular color-navy-500 font-bold line-height-xl'>Our Offices</p>
              <a href='https://www.jotform.com/tr/about/ankara/' className='flex gap-2 items-center font-normal font-circular color-navy-500 text-sm line-height-xl duration-150 ease-in hover:color-yellow-600 md:tracking-sm lg:text-lg'>
                <IconLocationPinFilled className='w-4 h-4' />
                Ankara | Hacettepe
              </a>
              <a href='https://www.jotform.com/tr/about/ankara/' className='flex gap-2 items-center font-normal font-circular color-navy-500 text-sm line-height-xl duration-150 ease-in hover:color-yellow-600 md:tracking-sm lg:text-lg'>
                <IconLocationPinFilled className='w-4 h-4' />
                Ankara | METU
              </a>
              <a href='https://www.jotform.com/tr/about/izmir/' className='flex gap-2 items-center font-normal font-circular color-navy-500 text-sm line-height-xl duration-150 ease-in hover:color-yellow-600 md:tracking-sm lg:text-lg'>
                <IconLocationPinFilled className='w-4 h-4' />
                İzmir
              </a>
              <a href='https://www.jotform.com/tr/about/istanbul/' className='flex gap-2 items-center font-normal font-circular color-navy-500 text-sm line-height-xl duration-150 ease-in hover:color-yellow-600 md:tracking-sm lg:text-lg'>
                <IconLocationPinFilled className='w-4 h-4' />
                İstanbul
              </a>
              <a href='https://www.jotform.com/about/san-francisco/' className='flex gap-2 items-center font-normal font-circular color-navy-500 text-sm line-height-xl duration-150 ease-in hover:color-yellow-600 md:tracking-sm lg:text-lg'>
                <IconLocationPinFilled className='w-4 h-4' />
                San Francisco
              </a>
            </div>
            <div>
              <p className='font-circular text-sm line-height-md color-navy-300 text-center md:text-left'>© 2024 Jotform Inc. The name "Jotform" and the Jotform logo are registered trademarks of Jotform Inc.</p>
            </div>
          </div>
        </div>
        <Dropdown
          className="max-w-xs w-70 mt-5 mb-10 sm:ml-10 md:mx-0"
          colorStyle="default"
          id=""
          size="medium"
          style={{}}
          theme="light"
        >
          <DropdownOption value="en">English</DropdownOption>
        </Dropdown>
      </div>
      <div className='flex flex-col w-full justify-center items-center bg-navy-100 sm:gap-1 md:px-10 md:py-5 md:flex-row md:justify-between md:w-full lg:gap-0'>
        <div className='flex flex-col items-center md:flex-row lg:divide-x md:divide-navy-50'>
          <a href='https://www.jotform.com/terms/' className='px-2.5 py-3 color-navy-400 text-md font-circular'>Terms & Conditions</a>
          <a href='https://www.jotform.com/privacy/' className='px-2.5 py-3 color-navy-400 text-md font-circular'>Privacy Policy</a>
          <a href='https://www.jotform.com/security/' className='px-2.5 py-3 color-navy-400 text-md font-circular'>Security</a>
          <a href='https://www.jotform.com/accessibility-statement/' className='px-2.5 py-3 color-navy-400 text-md font-circular'>Accessibility Statement</a>
        </div>
        <div className='flex flex-row items-center py-2.5 md:py-0'>
          <a href='https://www.facebook.com/Jotform'><IconFacebookCircleFilled className='h-8 w-8 mx-1 logocolor' /></a>
          <a href='https://x.com/jotform'><IconTwitter className='h-7 w-7 mx-1 p-1 outline radius-full logobackground color-navy-100' /></a>
          <a href="https://www.linkedin.com/company/jotform"><object className='h-7 mx-1 w-7 jlinkedin' /></a>
          <a href='https://www.jotform.com/blog/'><object className='h-7 w-7 jblog mx-1' /></a>
          <a href='https://stories.jotform.com/'><object className='h-7 w-7 jstories mx-1' /></a>
          <a href='https://www.pinterest.com/jotform/'><object className='h-7 w-7 jpinterest mx-1' /></a>
          <a href='https://www.youtube.com/@jotform'><object className='h-7 w-7 jyoutube mx-1' /></a>
          <a href='https://www.instagram.com/jotform_official/'><object className='h-7 w-7 jinstagram mx-1 md:hidden' /></a>
          <a href='https://unsplash.com/@jotform'><object className='h-7 w-7 junsplash mx-1' /></a>
        </div>
      </div>
    </div>
  );
};
export default Footer;

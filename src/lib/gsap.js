import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
CustomEase.create('idex', '0.2,0.8,0.2,1');
CustomEase.create('idexIO', '0.76,0,0.24,1');

export { gsap, ScrollTrigger, useGSAP };

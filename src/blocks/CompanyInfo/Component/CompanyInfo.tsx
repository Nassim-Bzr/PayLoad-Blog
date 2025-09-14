'use client'
import React from 'react'
import Image from 'next/image'
import styles from './CompanyInfo.module.scss'

export type CompanyInfoType = {
  companyName: string
  companyTagline?: string
  companyLogo?: {
    id: number
    url: string
    alt?: string
  }
  aboutCompany: string
  activitySector: string
  companySize: 'tpe' | 'pme' | 'eti' | 'large'
  entropyProduct?: string
  customStyles?: {
    backgroundColor?: 'white' | 'light-gray' 
    borderColor?: 'gray' | 'purple' | 'blue'
  }
  blockType: 'companyInfo'
}

const CompanyInfo: React.FC<CompanyInfoType> = ({
  companyName,
  companyTagline,
  companyLogo,
  aboutCompany,
  activitySector,
  companySize,
  entropyProduct,
  customStyles = { backgroundColor: 'beige', borderColor: 'gray' }
}) => {
  // Mapping des tailles d'entreprise
  const companySizeLabels = {
    tpe: 'Très petite entreprise (TPE)',
    pme: 'Petite et moyenne entreprise (PME)',
    eti: 'Entreprise de taille intermédiaire (ETI)',
    large: 'Grande entreprise'
  }

  // Classes CSS pour les couleurs
  const backgroundColorClass = `backgroundColor${customStyles.backgroundColor === 'white' ? 'White' : customStyles.backgroundColor === 'light-gray' ? 'LightGray' : 'Beige'}`
  const borderColorClass = `borderColor${customStyles.borderColor === 'purple' ? 'Purple' : customStyles.borderColor === 'blue' ? 'Blue' : 'Gray'}`

  return (
    <div className={styles.companyInfoContainer}>
      <div className={`${styles.companyInfoCard} ${styles[backgroundColorClass]} ${styles[borderColorClass]}`}>
        {/* Header avec icône */}
        <div className={styles.header}>
          <div className={styles.icon}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className={styles.title}>Informations de l'entreprise</h3>
        </div>

        {/* Logo et nom de l'entreprise */}
        <div className={styles.logoSection}>
          {companyLogo?.url && (
            <div className={styles.logoContainer}>
              <div className={styles.logoFrame}>
                <Image
                  src={companyLogo.url}
                  alt={companyLogo.alt || companyName}
                  width={250}
                  height={100}
                  className={styles.logo}
                />
              </div>
            </div>
          )}
          
          <div className={styles.companyName}>
            <h4 className={styles.companyTitle}>{companyName}</h4>
            {companyTagline && (
              <p className={styles.companyTagline}>{companyTagline}</p>
            )}
          </div>
        </div>

        {/* Informations de l'entreprise en grille */}
        <div className={styles.infoGrid}>
          {/* À propos */}
          <div className={styles.aboutSection}>
            <div className={styles.infoCard}>
              <h5 className={styles.sectionTitle}>
                <div className={`${styles.sectionBullet} ${styles.purple}`}></div>
                À propos de l'entreprise
              </h5>
              <p className={`${styles.sectionContent} ${styles.aboutContent}`}>{aboutCompany}</p>
            </div>
          </div>

          {/* Secteur d'activité */}
          <div className={styles.infoCard}>
            <h5 className={styles.sectionTitle}>
              <div className={`${styles.sectionBullet} ${styles.blue}`}></div>
              Secteur d'activité
            </h5>
            <p className={styles.sectionContent}>{activitySector}</p>
          </div>

          {/* Taille de l'entreprise */}
          <div className={styles.infoCard}>
            <h5 className={styles.sectionTitle}>
              <div className={`${styles.sectionBullet} ${styles.green}`}></div>
              Taille de l'entreprise
            </h5>
            <p className={styles.sectionContent}>{companySizeLabels[companySize]}</p>
          </div>

          {/* Produit Entropy */}
          {entropyProduct && (
            <div className={styles.entropySection}>
              <h5 className={styles.sectionTitle}>
                <div className={`${styles.sectionBullet} ${styles.purple}`}></div>
                Produit Entropy utilisé
              </h5>
              <div className={styles.entropyProduct}>
                {entropyProduct}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompanyInfo

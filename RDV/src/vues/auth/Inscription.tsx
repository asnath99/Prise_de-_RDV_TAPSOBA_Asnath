import React, {useState, useEffect} from "react";
 import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
 import ButtonComponent from "../../components/commons/ButtonComponent";
 import Icone from "../../components/commons/IconeComponent";
 import TextInputComponent from "../../components/specifics/auth/TextInput";
 import Loader from "../../components/commons/LoadingComponent";
 import {usePost} from '../../hooks/usePost'
 import Toast from "react-native-toast-message";
 import {saveToken} from '../../services/AuthStorage'
 import {saveData} from '../../services/DataStorage'

export default function Inscription({navigation}){

 const [formData, setFormData] = useState({
 fullName:'',
 email:'',
 telephone: '',
 password:'',
 })
 const [confirm_password, setConfirmpassword] = useState('')
 const [showPassword, setShowPassword] = useState(false)
 const [errors, setError] = useState({})

 const {loading, success, error, data, reset, postData} = usePost('/auth/inscription')

 function handleChange(name, value){
 setError(prev => ({...prev, [name]: ''}))
 setFormData({...formData, [name]: value})
 }

 function formValidate(){
 let newErrors = {}
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 const telRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;

 if(!formData.fullName.trim()) newErrors.fullName = 'Nom invalide'
 if(!formData.email.trim() || !emailRegex.test(formData.email)) newErrors.email = 'Email invalide'
 if(!formData.telephone.trim() || !telRegex.test(formData.telephone)) newErrors.telephone = 'Téléphone invalide'
 if(!formData.password.trim() || formData.password.length < 8) newErrors.password = '8 caractères minimum'
 if(!confirm_password.trim() || confirm_password !== formData.password) newErrors.confirm_password = 'Mot de passe différent'

 setError(newErrors)
 return Object.keys(newErrors).length === 0
 }

 async function handleSubmit(){
 if (!formValidate()) return
 await postData(formData)
 }

 useEffect(()=>{
 if(success){
 Toast.show({ type: 'success', text1: 'Redirection..', text2: 'Vérification du compte' })
 saveToken(data.token)
 setTimeout(()=>{ navigation.navigate('verifier-email', {email: formData.email}); reset() }, 2500)
 }
 if(error){
 Toast.show({ type: 'error', text1: 'Erreur', text2: error })
 reset()
 }
 }, [success, error])

 return(
 <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

 {/* ── TOP BAR ── */}
 <View style={styles.topBar}>
 <Text style={styles.appName}>✦ Allo Doc</Text>
 <TouchableOpacity onPress={()=> navigation.navigate('connexion')} style={styles.loginBtn}>
 <Text style={styles.loginBtnText}>Se connecter</Text>
 </TouchableOpacity>
 </View>

 {/* ── HERO ── */}
 <View style={styles.hero}>
 <Text style={styles.wave}>👋</Text>
 <Text style={styles.heroTitle}>
 Créez votre compte{'\n'}
 <Text style={styles.heroAccent}>en moins d'une minute</Text>
 </Text>
 <Text style={styles.heroSub}>Consultez vos médecins où que vous soyez.</Text>
 </View>

 {/* ── PROGRESSION ── */}
 <View style={styles.progressRow}>
 {[1,2,3,4].map(i => (
 <View key={i} style={[styles.pDot, i <= 2 && styles.pDotOn]} />
 ))}
 </View>

 {/* ── CARTE FORMULAIRE ── */}
 <View style={styles.formCard}>

 <View style={styles.sectionLabelRow}>
 <Text style={styles.sectionLabel}>Informations personnelles</Text>
 <View style={styles.sectionLine}/>
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Nom complet</Text>
 <TextInputComponent
 value={formData.fullName}
 onChangeText={(text)=>handleChange('fullName', text)}
 placeholder="Ex. Jean Kaboré"
 icone={'user'}
 erreur={errors.fullName}
 message={errors.fullName}
 />
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Adresse e-mail</Text>
 <TextInputComponent
 value={formData.email}
 onChangeText={(text)=>handleChange('email', text)}
 placeholder="jean@exemple.com"
 icone={'envelope'}
 erreur={errors.email}
 message={errors.email}
 />
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Téléphone</Text>
 <TextInputComponent
 value={formData.telephone}
 onChangeText={(text)=>handleChange('telephone', text)}
 placeholder="+226 70 00 00 00"
 icone={'phone'}
 erreur={errors.telephone}
 message={errors.telephone}
 />
 </View>

 {/* ── Séparateur ── */}
 <View style={styles.divider}>
 <View style={styles.dividerLine}/>
 <Text style={styles.dividerLabel}>🔒 sécurité</Text>
 <View style={styles.dividerLine}/>
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Mot de passe</Text>
 <TextInputComponent
 secureTextEntry={!showPassword}
 value={formData.password}
 onChangeText={(text)=>handleChange('password', text)}
 placeholder="8 caractères minimum"
 icone={'lock'}
 erreur={errors.password}
 message={errors.password}
 />
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Confirmer le mot de passe</Text>
 <View style={styles.confirmRow}>
 <View style={{flex: 1}}>
 <TextInputComponent
 secureTextEntry={!showPassword}
 value={confirm_password}
 onChangeText={(v)=>{ setConfirmpassword(v); setError(prev=>({...prev, confirm_password:''})) }}
 placeholder="Répétez le mot de passe"
 icone={'lock'}
 erreur={errors.confirm_password}
 message={errors.confirm_password}
 />
 </View>
 <ButtonComponent onPress={()=> setShowPassword(!showPassword)} style={styles.eyeBtn}>
 <Icone nom={showPassword ? 'eye' : 'eye-slash'} taille={20} color={'#a5b4fc'}/>
 </ButtonComponent>
 </View>
 </View>
 </View>

 {/* ── FOOTER ── */}
 <View style={styles.footer}>
 <ButtonComponent disabled={loading} onPress={handleSubmit} style={styles.submitBtn}>
 {loading ? (
 <Loader couleur={'#fff'}/>
 ) : (
 <Text style={styles.submitText}>Créer mon compte →</Text>
 )}
 </ButtonComponent>

 {/* Badges de confiance */}
 <View style={styles.trustRow}>
 <View style={styles.trustItem}>
 <Text style={styles.trustIcon}>🔐</Text>
 <Text style={styles.trustText}>Données sécurisées</Text>
 </View>
 <View style={styles.trustItem}>
 <Text style={styles.trustIcon}>🛡️</Text>
 <Text style={styles.trustText}>Confidentiel</Text>
 </View>
 <View style={styles.trustItem}>
 <Text style={styles.trustIcon}>✅</Text>
 <Text style={styles.trustText}>Certifié</Text>
 </View>
 </View>

 <Text style={styles.terms}>
 En continuant, vous acceptez nos{' '}
 <Text style={styles.termsLink}>Conditions d'utilisation</Text>
 </Text>
 </View>

 </ScrollView>
 )
 }

const styles = StyleSheet.create({
 container: {
 flex: 1,
 backgroundColor: '#f0f4ff',
 },
 content: {
 paddingBottom: 40,
 },

 /* ── Top bar ── */
 topBar: {
 paddingTop: 56,
 paddingHorizontal: 24,
 flexDirection: 'row',
 justifyContent: 'space-between',
 alignItems: 'center',
 },
 appName: {
 fontSize: 15,
 fontWeight: '600',
 color: '#4338ca',
 letterSpacing: 0.5,
 },
 loginBtn: {
 backgroundColor: '#e0e7ff',
 paddingHorizontal: 14,
 paddingVertical: 6,
 borderRadius: 20,
 },
 loginBtnText: {
 fontSize: 13,
 color: '#6366f1',
 fontWeight: '500',
 },

 /* ── Hero ── */
 hero: {
 paddingHorizontal: 24,
 paddingTop: 28,
 paddingBottom: 16,
 },
 wave: {
 fontSize: 26,
 marginBottom: 10,
 },
 heroTitle: {
 fontSize: 24,
 fontWeight: '500',
 color: '#1e1b4b',
 lineHeight: 32,
 marginBottom: 6,
 },
 heroAccent: {
 color: '#6366f1',
 },
 heroSub: {
 fontSize: 13,
 color: '#6b7280',
 },

 /* ── Progression ── */
 progressRow: {
 flexDirection: 'row',
 paddingHorizontal: 24,
 gap: 5,
 marginBottom: 16,
 },
 pDot: {
 flex: 1,
 height: 4,
 borderRadius: 2,
 backgroundColor: '#dde3f7',
 },
 pDotOn: {
 backgroundColor: '#6366f1',
 },

 /* ── Carte formulaire ── */
 formCard: {
 marginHorizontal: 16,
 backgroundColor: '#fff',
 borderRadius: 20,
 padding: 20,
 borderWidth: 0.5,
 borderColor: '#e0e7ff',
 },
 sectionLabelRow: {
 flexDirection: 'row',
 alignItems: 'center',
 marginBottom: 16,
 gap: 8,
 },
 sectionLabel: {
 fontSize: 11,
 color: '#9ca3af',
 letterSpacing: 1,
 textTransform: 'uppercase',
 },
 sectionLine: {
 flex: 1,
 height: 0.5,
 backgroundColor: '#e5e7eb',
 },
 fieldWrap: {
 marginBottom: 14,
 },
 fieldLabel: {
 fontSize: 11,
 color: '#6b7280',
 letterSpacing: 0.5,
 marginBottom: 5,
 },

 /* ── Divider ── */
 divider: {
 flexDirection: 'row',
 alignItems: 'center',
 gap: 8,
 marginVertical: 16,
 },
 dividerLine: {
 flex: 1,
 height: 0.5,
 backgroundColor: '#e5e7eb',
 },
 dividerLabel: {
 fontSize: 11,
 color: '#9ca3af',
 },

 /* ── Confirm row ── */
 confirmRow: {
 flexDirection: 'row',
 alignItems: 'center',
 gap: 8,
 },
 eyeBtn: {
 backgroundColor: '#f5f7ff',
 borderWidth: 1,
 borderColor: '#e0e7ff',
 borderRadius: 12,
 width: 48,
 height: 48,
 alignItems: 'center',
 justifyContent: 'center',
 },

 /* ── Footer ── */
 footer: {
 paddingHorizontal: 16,
 paddingTop: 20,
 },
 submitBtn: {
 backgroundColor: '#6366f1',
 borderRadius: 14,
 height: 52,
 alignItems: 'center',
 justifyContent: 'center',
 },
 submitText: {
 color: '#fff',
 fontSize: 15,
 fontWeight: '500',
 letterSpacing: 0.3,
 },
 trustRow: {
 flexDirection: 'row',
 justifyContent: 'center',
 gap: 16,
 marginTop: 16,
 },
 trustItem: {
 flexDirection: 'row',
 alignItems: 'center',
 gap: 4,
 },
 trustIcon: {
 fontSize: 12,
 },
 trustText: {
 fontSize: 11,
 color: '#9ca3af',
 },
 terms: {
 textAlign: 'center',
 fontSize: 11,
 color: '#9ca3af',
 marginTop: 12,
 },
 termsLink: {
 color: '#6366f1',
 },
 })
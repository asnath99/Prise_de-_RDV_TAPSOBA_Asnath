import React, { useEffect, useState } from "react";
 import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from "react-native";
 import ButtonComponent from "../../components/commons/ButtonComponent";
 import TextInputComponent from "../../components/specifics/auth/TextInput";
 import Icone from "../../components/commons/IconeComponent";
 import Loader from "../../components/commons/LoadingComponent";
 import { usePost } from "../../hooks/usePost";
 import Toast from "react-native-toast-message";

interface FormData {
 email: string;
 password: string;
 }

interface FormErrors {
 email?: string;
 password?: string;
 confirm_password?: string;
 }

interface NavigationProp {
 goBack: () => void;
 navigate: (screen: string) => void;
 }

export default function ResetPassword({ navigation }: { navigation: NavigationProp }): React.JSX.Element {

 const [formData, setFormData] = useState<FormData>({
 email: '',
 password: '',
 })
 const [confirm_password, setConfirmpassword] = useState<string>('')
 const [showPassword, setShowPassword] = useState<boolean>(false)
 const [errors, setError] = useState<FormErrors>({})

 const { loading, success, error, data, reset, postData } = usePost('/auth/reset-password')

 function handleChange(name: keyof FormData, value: string): void {
 setError(prev => ({ ...prev, [name]: '' }))
 setFormData({ ...formData, [name]: value })
 }

 function formValidate(): boolean {
 let newErrors: FormErrors = {}
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 if (!formData.email.trim() || !emailRegex.test(formData.email))
 newErrors.email = 'Email invalide'
 if (!formData.password.trim() || formData.password.length < 8)
 newErrors.password = '8 caractères minimum'
 if (!confirm_password.trim() || confirm_password !== formData.password)
 newErrors.confirm_password = 'Mot de passe différent'

 setError(newErrors)
 return Object.keys(newErrors).length === 0
 }

 async function handleSubmit(): Promise<void> {
 if (!formValidate()) return
 await postData(formData)
 }

 useEffect(() => {
 if (success) {
 Toast.show({
 type: 'success',
 text1: 'Mot de passe réinitialisé avec succès',
 text2: 'Redirection...'
 })
 setTimeout(() => { navigation.goBack(); reset() }, 2500)
 }
 if (error) {
 Toast.show({ type: 'error', text1: 'Erreur', text2: error })
 reset()
 }
 }, [success, error])

 return (
 <ScrollView
 style={styles.container}
 contentContainerStyle={styles.content}
 showsVerticalScrollIndicator={false}
 >
 {/* ── TOP BAR ── */}
 <View style={styles.topBar}>
 <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
 <Icone nom={'arrow-left'} taille={16} color={'#6366f1'} />
 </TouchableOpacity>
 <Text style={styles.appName}>✦ Allo Doc</Text>
 </View>

 {/* ── HERO ── */}
 <View style={styles.hero}>
 <Text style={styles.heroEmoji}>🔒</Text>
 <Text style={styles.heroTitle}>
 Réinitialisez votre{'\n'}
 <Text style={styles.heroAccent}>mot de passe</Text>
 </Text>
 <Text style={styles.heroSub}>
 Entrez votre email et choisissez un nouveau mot de passe sécurisé.
 </Text>
 </View>

 {/* ── CARTE FORMULAIRE ── */}
 <View style={styles.formCard}>

 <View style={styles.sectionLabelRow}>
 <Text style={styles.sectionLabel}>Vérification du compte</Text>
 <View style={styles.sectionLine} />
 </View>

 {/* ── Info box ── */}
 <View style={styles.infoBox}>
 <Text style={styles.infoIcon}>ℹ️</Text>
 <Text style={styles.infoText}>
 Utilisez l'email avec lequel vous avez créé votre compte Allo Doc.
 </Text>
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Adresse e-mail</Text>
 <TextInputComponent
 value={formData.email}
 onChangeText={(text: string) => handleChange('email', text)}
 placeholder="jean@exemple.com"
 icone={'envelope'}
 erreur={errors.email}
 message={errors.email}
 keyboardType="email-address"
 autoCapitalize="none"
 />
 </View>

 {/* ── Séparateur ── */}
 <View style={styles.divider}>
 <View style={styles.dividerLine} />
 <Text style={styles.dividerLabel}>🔒 nouveau mot de passe</Text>
 <View style={styles.dividerLine} />
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Nouveau mot de passe</Text>
 <TextInputComponent
 secureTextEntry={!showPassword}
 value={formData.password}
 onChangeText={(text: string) => handleChange('password', text)}
 placeholder="8 caractères minimum"
 icone={'lock'}
 erreur={errors.password}
 message={errors.password}
 />
 </View>

 <View style={styles.fieldWrap}>
 <Text style={styles.fieldLabel}>Confirmer le mot de passe</Text>
 <View style={styles.confirmRow}>
 <View style={{ flex: 1 }}>
 <TextInputComponent
 secureTextEntry={!showPassword}
 value={confirm_password}
 onChangeText={(v: string) => {
 setConfirmpassword(v)
 setError(prev => ({ ...prev, confirm_password: '' }))
 }}
 placeholder="Répétez le mot de passe"
 icone={'lock'}
 erreur={errors.confirm_password}
 message={errors.confirm_password}
 />
 </View>
 <ButtonComponent
 onPress={() => setShowPassword(!showPassword)}
 style={styles.eyeBtn}
 >
 <Icone nom={showPassword ? 'eye' : 'eye-slash'} taille={20} color={'#a5b4fc'} />
 </ButtonComponent>
 </View>
 </View>

 </View>

 {/* ── FOOTER ── */}
 <View style={styles.footer}>
 <ButtonComponent
 disabled={loading}
 onPress={handleSubmit}
 style={styles.submitBtn}
 >
 {loading ? (
 <Loader couleur={'#fff'} />
 ) : (
 <Text style={styles.submitText}>Réinitialiser →</Text>
 )}
 </ButtonComponent>

 <TouchableOpacity
 onPress={() => navigation.navigate('connexion')}
 style={styles.backLinkWrap}
 >
 <Text style={styles.backLinkText}>
 Vous vous souvenez ?{' '}
 <Text style={styles.backLinkAction}>Se connecter</Text>
 </Text>
 </TouchableOpacity>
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
 topBar: {
 paddingTop: 56,
 paddingHorizontal: 24,
 flexDirection: 'row',
 alignItems: 'center',
 gap: 12,
 },
 backBtn: {
 backgroundColor: '#e0e7ff',
 borderRadius: 12,
 width: 38,
 height: 38,
 alignItems: 'center',
 justifyContent: 'center',
 },
 appName: {
 fontSize: 15,
 fontWeight: '600',
 color: '#4338ca',
 letterSpacing: 0.5,
 },
 hero: {
 paddingHorizontal: 24,
 paddingTop: 28,
 paddingBottom: 20,
 },
 heroEmoji: {
 fontSize: 28,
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
 lineHeight: 20,
 },
 formCard: {
 marginHorizontal: 16,
 backgroundColor: '#fff',
 borderRadius: 20,
 padding: 24,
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
 infoBox: {
 backgroundColor: '#ede9fe',
 borderRadius: 12,
 padding: 12,
 flexDirection: 'row',
 gap: 10,
 alignItems: 'flex-start',
 marginBottom: 18,
 },
 infoIcon: {
 fontSize: 14,
 marginTop: 1,
 },
 infoText: {
 flex: 1,
 fontSize: 12,
 color: '#5b21b6',
 lineHeight: 18,
 },
 fieldWrap: {
 marginBottom: 16,
 },
 fieldLabel: {
 fontSize: 11,
 color: '#6b7280',
 letterSpacing: 0.5,
 marginBottom: 5,
 },
 divider: {
 flexDirection: 'row',
 alignItems: 'center',
 gap: 8,
 marginBottom: 16,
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
 footer: {
 paddingHorizontal: 16,
 paddingTop: 20,
 gap: 14,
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
 backLinkWrap: {
 alignItems: 'center',
 },
 backLinkText: {
 fontSize: 13,
 color: '#6b7280',
 },
 backLinkAction: {
 color: '#6366f1',
 fontWeight: '500',
 },
 })
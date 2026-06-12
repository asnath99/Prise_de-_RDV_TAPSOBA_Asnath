import React, { useCallback, useEffect, useState } from "react";
 import { Text, View, StyleSheet, FlatList, TouchableOpacity } from "react-native";
 import HeaderComponent from "../../components/specifics/Header";
 import { useGet } from "../../hooks/useGet";
 import { useFocusEffect } from "@react-navigation/native";
 import Loader from "../../components/commons/LoadingComponent";
 import ErrorData from "../../components/commons/ErrorData";
 import { useGetAllPage } from "../../hooks/useGetAlllPages";
 import ChargementData from "../../components/commons/Chargement";
 import ModalComponent from "../../components/specifics/patient/ModalComponent";
 import RenderFooter from "../../components/commons/renderFooter";
 import RenduPatient from "../../components/specifics/medecin/RenduPatient";

export default function Accueil(): React.JSX.Element {

 const [visible, setVisible] = useState<boolean>(false)

 const { data, loading, error, getData } = useGet(`/medecin/stats-rdv`)
 const total_rdv_today: number = data?.totalToday || 0

 const { data: dataPatients, loading: loadingPatients, error: errorPatients } = useGet(`/medecin/infos-patient-rdv?page=1&limit=10`)
 const patient: any[] = dataPatients?.patient || []

 const { allData, loading: loadingAllPatient, loadMore, refresh } = useGetAllPage(`/medecin/infos-patient-rdv`)
 const allPatient: any[] = allData?.patient || []

 useFocusEffect(
 useCallback(() => { getData() }, [])
 )

 useEffect(() => {
 if (visible) refresh()
 }, [visible])

 const totalFormatted: string = total_rdv_today > 9
 ? `${total_rdv_today}`
 : `0${total_rdv_today}`

 return (
 <>
 <View style={styles.container}>

 {/* ── TOP BAR ── */}
 <View style={styles.topBar}>
 <Text style={styles.appName}>✦ Allo Doc</Text>
 <View style={styles.notifBtn}>
 <Text style={styles.notifIcon}>🔔</Text>
 </View>
 </View>

 {/* ── HERO ── */}
 <View style={styles.hero}>
 <Text style={styles.heroSub}>Bonjour, Docteur 👋</Text>
 <Text style={styles.heroTitle}>
 Bienvenue{' '}
 <Text style={styles.heroAccent}>sur votre tableau</Text>
 </Text>
 </View>

 {/* ── CARTE STATISTIQUE ── */}
 <View style={styles.statCard}>
 <View style={styles.statLeft}>
 <Text style={styles.statLabel}>
 Total Rendez-Vous{'\n'}prévus aujourd'hui
 </Text>
 {loading ? (
 <Loader couleur={'#fff'} />
 ) : (
 <View style={styles.statNumberWrap}>
 <Text style={styles.statNumber}>{totalFormatted}</Text>
 </View>
 )}
 {error && <Text style={styles.statError}>{error}</Text>}
 </View>

 <View style={styles.statRight}>
 <View style={styles.statBadge}>
 <Text style={styles.statBadgeIcon}>📅</Text>
 <Text style={styles.statBadgeText}>Aujourd'hui</Text>
 </View>
 <View style={styles.statBadge}>
 <Text style={styles.statBadgeIcon}>✅</Text>
 <Text style={styles.statBadgeText}>Confirmés</Text>
 </View>
 <View style={styles.statBadge}>
 <Text style={styles.statBadgeIcon}>⏳</Text>
 <Text style={styles.statBadgeText}>En attente</Text>
 </View>
 </View>
 </View>

 {/* ── SECTION PATIENTS ── */}
 <View style={styles.section}>
 <View style={styles.sectionHeader}>
 <Text style={styles.sectionTitle}>Vos patients d'aujourd'hui</Text>
 <TouchableOpacity
 onPress={() => setVisible(true)}
 style={styles.voirToutBtn}
 >
 <Text style={styles.voirToutText}>Voir tout</Text>
 </TouchableOpacity>
 </View>

 {loadingPatients ? (
 <ChargementData />
 ) : patient.length === 0 ? (
 <View style={styles.emptyWrap}>
 <Text style={styles.emptyIcon}>🗓️</Text>
 <Text style={styles.emptyText}>
 {errorPatients ? '' : "Aucun patient aujourd'hui"}
 </Text>
 </View>
 ) : (
 <FlatList
 data={patient}
 showsVerticalScrollIndicator={false}
 contentContainerStyle={{ paddingBottom: 110 }}
 keyExtractor={(item: any) => item.id.toString()}
 renderItem={({ item }: { item: any }) => <RenduPatient item={item} />}
 />
 )}

 {errorPatients && <ErrorData message={errorPatients} />}
 </View>

 </View>

 <ModalComponent
 visible={visible}
 onPress={() => setVisible(false)}
 title={'Tous les patients'}
 data={allPatient}
 loading={loadingAllPatient}
 onEndReached={loadMore}
 renderItem={({ item }: { item: any }) => <RenduPatient item={item} />}
 renderFooter={<RenderFooter loading={loadingAllPatient} />}
 />
 </>
 )
 }

const styles = StyleSheet.create({
 container: {
 flex: 1,
 backgroundColor: '#f0f4ff',
 },

 /* ── Top bar ── */
 topBar: {
 paddingTop: 56,
 paddingHorizontal: 20,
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
 notifBtn: {
 backgroundColor: '#e0e7ff',
 borderRadius: 12,
 width: 38,
 height: 38,
 alignItems: 'center',
 justifyContent: 'center',
 },
 notifIcon: {
 fontSize: 17,
 },

 /* ── Hero ── */
 hero: {
 paddingHorizontal: 20,
 paddingTop: 24,
 paddingBottom: 4,
 },
 heroSub: {
 fontSize: 13,
 color: '#6b7280',
 marginBottom: 2,
 },
 heroTitle: {
 fontSize: 22,
 fontWeight: '500',
 color: '#1e1b4b',
 },
 heroAccent: {
 color: '#6366f1',
 },

 /* ── Stat card ── */
 statCard: {
 marginHorizontal: 20,
 marginTop: 20,
 backgroundColor: '#6366f1',
 borderRadius: 20,
 padding: 20,
 flexDirection: 'row',
 justifyContent: 'space-between',
 alignItems: 'center',
 },
 statLeft: {
 flex: 1,
 gap: 12,
 },
 statLabel: {
 fontSize: 13,
 color: 'rgba(255,255,255,0.8)',
 lineHeight: 20,
 fontWeight: '500',
 },
 statNumberWrap: {
 backgroundColor: '#fff',
 alignSelf: 'flex-start',
 borderRadius: 14,
 paddingHorizontal: 18,
 paddingVertical: 10,
 },
 statNumber: {
 fontSize: 28,
 fontWeight: '700',
 color: '#6366f1',
 },
 statError: {
 color: '#fca5a5',
 fontSize: 12,
 },
 statRight: {
 gap: 8,
 alignItems: 'flex-end',
 },
 statBadge: {
 backgroundColor: 'rgba(255,255,255,0.15)',
 borderRadius: 10,
 paddingHorizontal: 10,
 paddingVertical: 6,
 alignItems: 'center',
 gap: 2,
 },
 statBadgeIcon: {
 fontSize: 16,
 },
 statBadgeText: {
 fontSize: 10,
 color: '#fff',
 },

 /* ── Section patients ── */
 section: {
 marginHorizontal: 20,
 marginTop: 24,
 flex: 1,
 },
 sectionHeader: {
 flexDirection: 'row',
 justifyContent: 'space-between',
 alignItems: 'center',
 marginBottom: 14,
 },
 sectionTitle: {
 fontSize: 15,
 fontWeight: '500',
 color: '#1e1b4b',
 },
 voirToutBtn: {
 backgroundColor: '#e0e7ff',
 paddingHorizontal: 12,
 paddingVertical: 5,
 borderRadius: 20,
 },
 voirToutText: {
 fontSize: 12,
 color: '#6366f1',
 fontWeight: '500',
 },

 /* ── Empty state ── */
 emptyWrap: {
 alignItems: 'center',
 paddingTop: 40,
 gap: 8,
 },
 emptyIcon: {
 fontSize: 36,
 },
 emptyText: {
 fontSize: 13,
 color: '#9ca3af',
 },
 })
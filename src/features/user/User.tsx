import React from 'react';
import {
	User as UserIcon,
	Mail,
	ShieldCheck,
	ShieldAlert,
	CheckCircle2,
	XCircle,
	BadgeCheck,
	Calendar,
	MoreVertical, ArrowLeft
} from 'lucide-react';
import Link from "next/link";
import {useUserContext} from '@/context/UserContext';
import {useRouter} from "next/navigation";

interface StatusBadgeProps {
	active: boolean;
	label: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({active, label, icon: Icon}) => (
	<span
		className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
			active
				? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
				: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20'
		}`}
	>
		<Icon className="w-3.5 h-3.5 mr-1"/>
		{label}
	</span>
);

export default function User() {
	const {selectedUser, setSelectedUser} = useUserContext();
	const router = useRouter();
	
	if (!selectedUser) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-slate-50 dark:bg-slate-900/50 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
				<div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
					<UserIcon className="w-12 h-12 text-slate-400 opacity-50" />
				</div>
				<h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No User Selected</h3>
				<p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-6">
					Please select an user from the list to view their details.
				</p>
				<button
					onClick={() => {
						setSelectedUser(selectedUser);
						router.push(`/users`);
					}}
					className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
				>
					<ArrowLeft className="w-4 h-4 mr-2" />
					Back to List
				</button>
			</div>
		);
	}
	
	return (
		<div className="w-full">
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
				<div className="flex items-center gap-5">
					<div
						className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 dark:shadow-none">
            		<span className="text-2xl font-bold">
              			{selectedUser.firstName[0]}{selectedUser.lastName[0]}
		            </span>
					</div>
					
					<div>
						<div className="flex items-center gap-3">
							<h1 className="text-3xl font-bold text-slate-900 dark:text-white/90">
								{selectedUser.firstName} {selectedUser.lastName}
							</h1>
							{selectedUser.isVerified && (
								<BadgeCheck className="w-6 h-6 text-blue-500" fill="currentColor" fillOpacity={0.1}/>
							)}
						</div>
						<p className="text-slate-500 dark:text-slate-400 flex items-center mt-1">
							<Mail className="w-4 h-4 mr-2"/>
							{selectedUser.email}
						</p>
					</div>
				</div>
				
				<div className="flex items-center gap-2">
					<Link
						href="/users"
						className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
					>
						All Users
					</Link>
					<button
						className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg transition-colors">
						<MoreVertical className="w-5 h-5"/>
					</button>
				</div>
			</div>
			
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				<div className="space-y-6">
					<div
						className="bg-slate-50 dark:bg-white/[0.03] rounded-2xl p-6 border border-slate-100 dark:border-gray-800">
						<h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Account Status</h3>
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<span className="text-sm text-slate-600 dark:text-slate-400">Verification</span>
								<StatusBadge
									active={selectedUser.isVerified}
									label={selectedUser.isVerified ? "Verified" : "Unverified"}
									icon={selectedUser.isVerified ? CheckCircle2 : ShieldAlert}
								/>
							</div>
							
							<div className="flex items-center justify-between">
								<span className="text-sm text-slate-600 dark:text-slate-400">SignIn Access</span>
								<StatusBadge
									active={selectedUser.isEnabled}
									label={selectedUser.isEnabled ? "Enabled" : "Disabled"}
									icon={selectedUser.isEnabled ? ShieldCheck : XCircle}
								/>
							</div>
						</div>
					</div>
					
					<div
						className="bg-slate-50 dark:bg-white/[0.03] rounded-2xl p-6 border border-slate-100 dark:border-gray-800">
						<h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Meta Information</h3>
						<div className="space-y-3">
							<div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
								<Calendar className="w-4 h-4 mr-3 text-slate-400"/>
								<span>User ID: <span className="font-mono">{selectedUser.id}</span></span>
							</div>
						</div>
					</div>
				</div>
				
				<div className="lg:col-span-2 space-y-8">
					<div>
						<h2 className="text-xl font-bold text-slate-900 dark:text-white/90 mb-4">Assigned Roles</h2>
						<div className="flex flex-wrap gap-2">
							{selectedUser.roles && selectedUser.roles.length > 0 ? (
								selectedUser.roles.map((role) => (
									<div
										key={role.id}
										className="group flex items-center px-4 py-2 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-500 transition-all duration-200 cursor-default"
									>
										<div
											className="w-2 h-2 rounded-full bg-indigo-500 mr-3 group-hover:scale-125 transition-transform"
										/>
										<span
											className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-400">
											{role.name.replace('_', ' ')}
										</span>
									</div>
								))
							) : (
								<p className="text-slate-400 italic text-sm">No roles assigned to this account.</p>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

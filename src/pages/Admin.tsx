import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Image,
  Users,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  Upload,
  Trash2,
  Eye,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type TabType = "dashboard" | "services" | "team" | "messages" | "settings";

const Admin = () => {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin/login");
      return;
    }

    // Verify admin status
    const { data: adminData } = await supabase
      .from("admin_users")
      .select("*")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (!adminData) {
      await supabase.auth.signOut();
      navigate("/admin/login");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [servicesRes, teamRes, messagesRes, settingsRes] = await Promise.all([
        supabase.from("services").select("*, service_images(*)").order("display_order"),
        supabase.from("team_members").select("*").order("display_order"),
        supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }),
        supabase.from("site_settings").select("*"),
      ]);

      setServices(servicesRes.data || []);
      setTeamMembers(teamRes.data || []);
      setMessages(messagesRes.data || []);
      
      const settingsObj: any = {};
      settingsRes.data?.forEach((s) => {
        settingsObj[s.setting_key] = s.setting_value;
      });
      setSettings(settingsObj);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const markMessageRead = async (id: string) => {
    await supabase.from("contact_submissions").update({ is_read: true }).eq("id", id);
    fetchData();
  };

  const sidebarItems = [
    { id: "dashboard" as TabType, icon: LayoutDashboard, label: "Dashboard" },
    { id: "services" as TabType, icon: Image, label: "Services & Images" },
    { id: "team" as TabType, icon: Users, label: "Team Members" },
    { id: "messages" as TabType, icon: Mail, label: "Messages" },
    { id: "settings" as TabType, icon: Settings, label: "Settings" },
  ];

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 gradient-wood transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6">
          <h1 className="font-serif text-2xl font-bold text-white">
            KM<span className="text-amber-500">WOOD</span>
          </h1>
          <p className="text-white/60 text-xs uppercase tracking-wider mt-1">
            Admin Dashboard
          </p>
        </div>

        <nav className="px-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-colors ${
                activeTab === item.id
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
              {item.id === "messages" && unreadCount > 0 && (
                <span className="ml-auto bg-amber-500 text-charcoal text-xs font-bold px-2 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-sm transition-colors"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Header */}
        <header className="bg-card shadow-card px-6 py-4 flex items-center justify-between lg:justify-end">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-foreground"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"
            >
              <Eye size={16} />
              View Website
            </a>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <>
              {/* Dashboard Tab */}
              {activeTab === "dashboard" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Dashboard Overview
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-card p-6 rounded-sm shadow-card">
                      <Image className="w-8 h-8 text-primary mb-4" />
                      <p className="text-3xl font-bold text-foreground">{services.length}</p>
                      <p className="text-muted-foreground text-sm">Active Services</p>
                    </div>
                    <div className="bg-card p-6 rounded-sm shadow-card">
                      <Users className="w-8 h-8 text-primary mb-4" />
                      <p className="text-3xl font-bold text-foreground">{teamMembers.length}</p>
                      <p className="text-muted-foreground text-sm">Team Members</p>
                    </div>
                    <div className="bg-card p-6 rounded-sm shadow-card">
                      <Mail className="w-8 h-8 text-primary mb-4" />
                      <p className="text-3xl font-bold text-foreground">{messages.length}</p>
                      <p className="text-muted-foreground text-sm">Total Messages</p>
                    </div>
                    <div className="bg-card p-6 rounded-sm shadow-card">
                      <Mail className="w-8 h-8 text-amber-500 mb-4" />
                      <p className="text-3xl font-bold text-foreground">{unreadCount}</p>
                      <p className="text-muted-foreground text-sm">Unread Messages</p>
                    </div>
                  </div>

                  {/* Recent Messages */}
                  <div className="mt-8">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                      Recent Messages
                    </h3>
                    <div className="bg-card rounded-sm shadow-card overflow-hidden">
                      {messages.slice(0, 5).map((msg) => (
                        <div
                          key={msg.id}
                          className={`p-4 border-b border-border last:border-0 ${
                            !msg.is_read ? "bg-primary/5" : ""
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-foreground">{msg.name}</p>
                              <p className="text-sm text-muted-foreground">{msg.email}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {new Date(msg.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                            {msg.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Services Tab */}
              {activeTab === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Services & Images
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Manage your services and their image galleries here. Each service can have up to 100 images.
                  </p>
                  <div className="grid gap-6">
                    {services.map((service) => (
                      <div key={service.id} className="bg-card p-6 rounded-sm shadow-card">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-serif text-xl font-semibold text-foreground">
                              {service.name}
                            </h3>
                            <p className="text-muted-foreground text-sm">
                              {service.service_images?.length || 0} images
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Upload size={16} className="mr-2" />
                            Add Images
                          </Button>
                        </div>
                        <p className="text-muted-foreground text-sm mb-4">
                          {service.description}
                        </p>
                        {service.service_images && service.service_images.length > 0 && (
                          <div className="grid grid-cols-6 gap-2">
                            {service.service_images.slice(0, 6).map((img: any) => (
                              <div
                                key={img.id}
                                className="aspect-square bg-secondary rounded-sm overflow-hidden"
                              >
                                <img
                                  src={img.image_url}
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Team Tab */}
              {activeTab === "team" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-serif text-2xl font-bold text-foreground">
                      Team Members
                    </h2>
                    <Button variant="default">Add Member</Button>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {teamMembers.map((member) => (
                      <div key={member.id} className="bg-card p-6 rounded-sm shadow-card">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="font-serif text-xl text-primary font-bold">
                              {member.name.split(" ").map((n: string) => n[0]).join("")}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{member.name}</h3>
                            <p className="text-amber-600 text-sm">{member.role}</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Messages Tab */}
              {activeTab === "messages" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Contact Messages
                  </h2>
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`bg-card p-6 rounded-sm shadow-card ${
                          !msg.is_read ? "border-l-4 border-amber-500" : ""
                        }`}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-semibold text-foreground">{msg.name}</h3>
                            <p className="text-sm text-muted-foreground">{msg.email}</p>
                            {msg.phone && (
                              <p className="text-sm text-muted-foreground">{msg.phone}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">
                              {new Date(msg.created_at).toLocaleString()}
                            </span>
                            {!msg.is_read && (
                              <button
                                onClick={() => markMessageRead(msg.id)}
                                className="p-1 text-amber-500 hover:text-amber-600"
                                title="Mark as read"
                              >
                                <Check size={18} />
                              </button>
                            )}
                          </div>
                        </div>
                        <p className="text-foreground">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Site Settings
                  </h2>
                  <div className="max-w-2xl space-y-6">
                    <div className="bg-card p-6 rounded-sm shadow-card">
                      <h3 className="font-semibold text-foreground mb-4">Logo</h3>
                      <div className="flex items-center gap-4">
                        <div className="w-32 h-32 bg-secondary rounded-sm flex items-center justify-center">
                          {settings.logo_url ? (
                            <img
                              src={settings.logo_url}
                              alt="Logo"
                              className="max-w-full max-h-full"
                            />
                          ) : (
                            <span className="font-serif text-2xl text-primary font-bold">
                              KM<span className="text-amber-500">WOOD</span>
                            </span>
                          )}
                        </div>
                        <Button variant="outline">
                          <Upload size={16} className="mr-2" />
                          Upload Logo
                        </Button>
                      </div>
                    </div>

                    <div className="bg-card p-6 rounded-sm shadow-card">
                      <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone
                          </label>
                          <Input defaultValue={settings.company_phone || ""} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email
                          </label>
                          <Input defaultValue={settings.company_email || ""} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Address
                          </label>
                          <Textarea defaultValue={settings.company_address || ""} rows={3} />
                        </div>
                        <Button variant="default">Save Changes</Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-charcoal/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Admin;

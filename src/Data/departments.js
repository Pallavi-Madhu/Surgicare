import { 
  FaHeartbeat, 
  FaUserMd, 
  FaEye, 
  FaStethoscope,
  FaCut, 
  FaBrain, 
  FaUserNurse, 
  FaSyringe,
  //FaAmbulance,
  FaMedkit,
  FaProcedures
} from "react-icons/fa";

const departments = [
  //{ id: "critical-care", name: "Critical Care", icon: FaAmbulance },
  {
    id: "anesthesiology-critical-care",
    name: "Anaesthesiology & Critical Care",
    displayName: ["Anaesthesiology", "and Critical Care"],
    icon: FaSyringe
  },
  { id: "cardiac-surgery", name: "Cardiac Surgery", icon: FaHeartbeat },
  { id: "cardiology", name: "Cardiology", icon: FaStethoscope },
  { id: "nephrology", name: "Nephrology", icon: FaProcedures },
  { id: "neurosurgery", name: "Neurosurgery", icon: FaBrain },
  { id: "ophthalmology", name: "Ophthalmology", icon: FaEye },
  { id: "pulmonology", name: "Pulmonology", icon: FaMedkit },
  { id: "general-surgery", name: "General Surgery", icon: FaCut },
  { id: "plastic-surgery", name: "Plastic Surgery", icon: FaUserMd },
  { id: "orthopedic", name: "Orthopedic", icon: FaUserNurse },
];

export default departments;
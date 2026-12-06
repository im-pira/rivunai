import CameraControlPanel, {
    type CameraControlPanelProps,
} from "@/registry/camera-control-panel/camera-control-panel";

export default function CameraControlPanelExample(
    props: CameraControlPanelProps,
) {
    return <CameraControlPanel {...props} />;
}

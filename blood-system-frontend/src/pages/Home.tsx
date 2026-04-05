import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Container from "../components/layout/Container";
import { useTheme } from "../store/useTheme";

export default function Home() {
  const { toggleTheme } = useTheme();

  return (
    <Container>
      <div className="space-y-4">
        <Button onClick={toggleTheme}>Toggle Theme</Button>

        <Card>
          <h1 className="text-xl font-semibold">Blood System</h1>
          <Input placeholder="Enter blood group" />
        </Card>
      </div>
    </Container>
  );
}
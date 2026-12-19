import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { TextArea } from "../ui/textarea";

function JobApplyForm() {
  return (
    <div className="brutal-border lg:border-l-0 p-8">
      <h3 className="font-heading text-xl font-bold mb-6 border-b-3 border-foreground pb-4">
        APPLY NOW
      </h3>
      <div className="space-y-4">
        <Input label="FULL NAME" placeholder="YOUR NAME" type="text" />
        <Input label="EMAIL" placeholder="YOUR@EMAIL.COM" type="email" />
        <Input label="LINKEDIN" placeholder="LINKEDIN.COM/IN/..." type="url" />

        <div>
          <label className="font-heading text-xs font-bold uppercase block mb-2">
            RESUME
          </label>
          <div className="brutal-border border-dashed border-3 p-8 text-center cursor-pointer hover:bg-accent/10 transition-none">
            <p className="font-mono text-sm font-bold">DROP FILE HERE</p>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              PDF, DOC — MAX 5MB
            </p>
          </div>
        </div>
        <div>
          <label className="font-heading text-xs font-bold uppercase block mb-2">
            COVER NOTE
          </label>
          <TextArea
            className="w-full brutal-border resize-none bg-background px-4 py-3 font-mono text-sm"
            placeholder="WHY THIS ROLE?"
          />
        </div>
        <Button variant="accent" className="w-full mt-4">
          SUBMIT APPLICATION →
        </Button>
      </div>
    </div>
  );
}

export default JobApplyForm;

import type { Resource, DownloadState } from '../../../types/content';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import resources from '../data/resources';
import { fetchResource, saveResource } from '../utils/downloadResource';

const ResourcesSection = () => {
  const [downloads, setDownloads] = useState<Record<number, DownloadState>>({});
  const active = useRef(new Map<number, AbortController>());
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    const requests = active.current;
    return () => {
      mounted.current = false;
      requests.forEach(controller => controller.abort());
      requests.clear();
    };
  }, []);

  const download = async (resource: Resource) => {
    if (active.current.has(resource.id)) return;
    const controller = new AbortController();
    active.current.set(resource.id, controller);
    setDownloads(previous => ({ ...previous, [resource.id]: { loading: true } }));
    let timedOut = false;
    const timeout = window.setTimeout(() => { timedOut = true; controller.abort(); }, 30000);
    try {
      const blob = await fetchResource(resource, controller.signal);
      if (!mounted.current) return;
      if (controller.signal.aborted) throw new Error('Download cancelled.');
      saveResource(blob, resource.fileName);
      setDownloads(previous => ({ ...previous, [resource.id]: { message: 'Download started. Check your browser downloads.' } }));
    } catch (error) {
      if (mounted.current) {
        const message = timedOut ? 'The download timed out. Please try again.' : (error instanceof Error ? error.message : String(error)) || 'Download failed. Please check your connection and try again.';
        setDownloads(previous => ({ ...previous, [resource.id]: { error: true, message } }));
      }
    } finally {
      window.clearTimeout(timeout);
      active.current.delete(resource.id);
    }
  };

  return (
    <section className="space-y-6" aria-labelledby="developer-resources-title">
      <div className="text-center">
        <h2 id="developer-resources-title" className="mb-3 text-2xl font-bold font-heading text-foreground md:text-3xl">Free Developer Resources</h2>
        <p className="text-base text-muted-foreground md:text-lg">Practical PDF guides and architecture starter templates you can keep and use.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {resources.map(resource => {
          const state = downloads[resource.id] || {};
          return (
            <div key={resource.id} className="flex flex-col rounded-lg border border-border bg-card p-6">
              <div className="mb-4 flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10"><Icon name={resource.icon} size={24} color="var(--color-primary)" /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-lg font-bold font-heading text-foreground">{resource.title}</h3>
                  <p className="text-xs text-muted-foreground">{resource.type} · {resource.size}</p>
                </div>
              </div>
              <p className="mb-5 flex-1 text-sm text-muted-foreground">{resource.description}</p>
              <Button type="button" variant="outline" iconName="Download" iconPosition="left" fullWidth disabled={Boolean(state.loading)} aria-busy={Boolean(state.loading)} onClick={() => download(resource)}>
                {state.loading ? 'Preparing download...' : state.error ? 'Retry download' : 'Download Free'}
              </Button>
              {state.message && <p role={state.error ? 'alert' : 'status'} className={`mt-3 text-sm ${state.error ? 'text-destructive' : 'text-muted-foreground'}`}>{state.message}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default ResourcesSection;
